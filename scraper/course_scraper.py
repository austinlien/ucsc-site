#!/usr/bin/env python3
"""
Course Planner Web Scraper
Automatically extracts course and major data from school websites
"""

import requests
import json
import time
import re
from bs4 import BeautifulSoup
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager
from selenium.webdriver.chrome.options import Options
import pandas as pd
from datetime import datetime
import os
import logging

# Set up logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

class CourseScraper:
    def __init__(self, config_file='scraper_config.json'):
        """Initialize the scraper with configuration"""
        self.config = self.load_config(config_file)
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        })
        self.driver = None
        
    def load_config(self, config_file):
        """Load scraper configuration"""
        default_config = {
            "school_name": "Your University",
            "base_url": "https://your-university.edu",
            "majors_url": "https://your-university.edu/majors",
            "courses_url": "https://your-university.edu/courses",
            "selenium_timeout": 10,
            "request_delay": 1,
            "output_dir": "../data",
            "majors": {
                "computer-science": {
                    "url": "https://your-university.edu/cs-requirements",
                    "name": "Computer Science",
                    "icon": "fas fa-laptop-code",
                    "color": "#667eea"
                }
            }
        }
        
        if os.path.exists(config_file):
            with open(config_file, 'r') as f:
                config = json.load(f)
            # Merge with defaults
            for key, value in default_config.items():
                if key not in config:
                    config[key] = value
            return config
        else:
            # Create default config file
            with open(config_file, 'w') as f:
                json.dump(default_config, f, indent=2)
            logger.info(f"Created default config file: {config_file}")
            return default_config
    
    def setup_selenium(self):
        """Setup Selenium WebDriver"""
        chrome_options = Options()
        chrome_options.add_argument('--headless')  # Run in background
        chrome_options.add_argument('--no-sandbox')
        chrome_options.add_argument('--disable-dev-shm-usage')
        chrome_options.add_argument('--disable-gpu')
        chrome_options.add_argument('--window-size=1920,1080')
        
        service = Service(ChromeDriverManager().install())
        self.driver = webdriver.Chrome(service=service, options=chrome_options)
        self.driver.implicitly_wait(self.config['selenium_timeout'])
        
    def close_selenium(self):
        """Close Selenium WebDriver"""
        if self.driver:
            self.driver.quit()
    
    def scrape_majors(self):
        """Scrape major information from the school website"""
        logger.info("Starting major scraping...")
        majors_data = {"majors": {}}
        
        try:
            # Method 1: Try simple HTTP request first
            response = self.session.get(self.config['majors_url'])
            if response.status_code == 200:
                soup = BeautifulSoup(response.content, 'html.parser')
                majors = self.extract_majors_from_soup(soup)
                majors_data["majors"] = majors
            else:
                # Method 2: Use Selenium if HTTP fails
                self.setup_selenium()
                self.driver.get(self.config['majors_url'])
                majors = self.extract_majors_from_selenium()
                majors_data["majors"] = majors
                
        except Exception as e:
            logger.error(f"Error scraping majors: {e}")
            # Fallback to manual configuration
            majors_data["majors"] = self.config.get("majors", {})
        
        return majors_data
    
    def extract_majors_from_soup(self, soup):
        """Extract major data from BeautifulSoup object"""
        majors = {}
        
        # Common selectors for major cards/links
        major_selectors = [
            'div.major-card',
            'div.major-item',
            'a[href*="major"]',
            'div.program-card',
            'li.major-option'
        ]
        
        for selector in major_selectors:
            elements = soup.select(selector)
            if elements:
                logger.info(f"Found {len(elements)} majors using selector: {selector}")
                for element in elements:
                    major_data = self.extract_major_data(element)
                    if major_data:
                        majors[major_data['id']] = major_data
                break
        
        return majors
    
    def extract_majors_from_selenium(self):
        """Extract major data using Selenium"""
        majors = {}
        
        # Wait for page to load
        WebDriverWait(self.driver, 10).until(
            EC.presence_of_element_located((By.TAG_NAME, "body"))
        )
        
        # Try different selectors
        selectors = [
            'div[class*="major"]',
            'div[class*="program"]',
            'a[href*="major"]',
            'div[class*="degree"]'
        ]
        
        for selector in selectors:
            try:
                elements = self.driver.find_elements(By.CSS_SELECTOR, selector)
                if elements:
                    logger.info(f"Found {len(elements)} majors using selector: {selector}")
                    for element in elements:
                        major_data = self.extract_major_data_selenium(element)
                        if major_data:
                            majors[major_data['id']] = major_data
                    break
            except Exception as e:
                logger.warning(f"Selector {selector} failed: {e}")
                continue
        
        return majors
    
    def extract_major_data(self, element):
        """Extract major data from a BeautifulSoup element"""
        try:
            # Extract name
            name_elem = element.find(['h1', 'h2', 'h3', 'h4', 'a', 'span'], class_=re.compile(r'(title|name|major)', re.I))
            if not name_elem:
                name_elem = element.find(['h1', 'h2', 'h3', 'h4', 'a', 'span'])
            
            if not name_elem:
                return None
                
            name = name_elem.get_text(strip=True)
            if not name:
                return None
            
            # Create ID from name
            major_id = re.sub(r'[^a-z0-9-]', '-', name.lower())
            major_id = re.sub(r'-+', '-', major_id).strip('-')
            
            # Extract description
            desc_elem = element.find(['p', 'div'], class_=re.compile(r'(desc|summary|about)', re.I))
            if not desc_elem:
                desc_elem = element.find('p')
            
            description = desc_elem.get_text(strip=True) if desc_elem else f"Study of {name.lower()}"
            
            # Extract link if available
            link_elem = element.find('a')
            url = link_elem.get('href') if link_elem else None
            
            return {
                'id': major_id,
                'name': name,
                'description': description,
                'icon': self.get_icon_for_major(name),
                'color': self.get_color_for_major(name),
                'url': url
            }
            
        except Exception as e:
            logger.warning(f"Error extracting major data: {e}")
            return None
    
    def extract_major_data_selenium(self, element):
        """Extract major data from a Selenium element"""
        try:
            # Extract name
            name_elem = element.find_element(By.CSS_SELECTOR, 'h1, h2, h3, h4, a, span')
            name = name_elem.text.strip()
            
            if not name:
                return None
            
            # Create ID from name
            major_id = re.sub(r'[^a-z0-9-]', '-', name.lower())
            major_id = re.sub(r'-+', '-', major_id).strip('-')
            
            # Extract description
            try:
                desc_elem = element.find_element(By.CSS_SELECTOR, 'p, div')
                description = desc_elem.text.strip()
            except:
                description = f"Study of {name.lower()}"
            
            # Extract link if available
            try:
                link_elem = element.find_element(By.CSS_SELECTOR, 'a')
                url = link_elem.get_attribute('href')
            except:
                url = None
            
            return {
                'id': major_id,
                'name': name,
                'description': description,
                'icon': self.get_icon_for_major(name),
                'color': self.get_color_for_major(name),
                'url': url
            }
            
        except Exception as e:
            logger.warning(f"Error extracting major data: {e}")
            return None
    
    def get_icon_for_major(self, major_name):
        """Get appropriate FontAwesome icon for major"""
        major_lower = major_name.lower()
        
        icon_map = {
            'computer': 'fas fa-laptop-code',
            'cs': 'fas fa-laptop-code',
            'software': 'fas fa-laptop-code',
            'business': 'fas fa-briefcase',
            'management': 'fas fa-briefcase',
            'engineering': 'fas fa-cogs',
            'psychology': 'fas fa-brain',
            'biology': 'fas fa-dna',
            'english': 'fas fa-book',
            'literature': 'fas fa-book',
            'mathematics': 'fas fa-calculator',
            'math': 'fas fa-calculator',
            'physics': 'fas fa-atom',
            'chemistry': 'fas fa-flask',
            'history': 'fas fa-landmark',
            'art': 'fas fa-palette',
            'music': 'fas fa-music',
            'medicine': 'fas fa-stethoscope',
            'nursing': 'fas fa-user-nurse',
            'law': 'fas fa-gavel',
            'education': 'fas fa-chalkboard-teacher'
        }
        
        for keyword, icon in icon_map.items():
            if keyword in major_lower:
                return icon
        
        return 'fas fa-graduation-cap'  # Default icon
    
    def get_color_for_major(self, major_name):
        """Get appropriate color for major"""
        major_lower = major_name.lower()
        
        color_map = {
            'computer': '#667eea',
            'cs': '#667eea',
            'software': '#667eea',
            'business': '#28a745',
            'management': '#28a745',
            'engineering': '#dc3545',
            'psychology': '#ffc107',
            'biology': '#17a2b8',
            'english': '#6f42c1',
            'literature': '#6f42c1',
            'mathematics': '#e74c3c',
            'math': '#e74c3c',
            'physics': '#3498db',
            'chemistry': '#9b59b6',
            'history': '#f39c12',
            'art': '#e67e22',
            'music': '#8e44ad',
            'medicine': '#e74c3c',
            'nursing': '#e74c3c',
            'law': '#34495e',
            'education': '#16a085'
        }
        
        for keyword, color in color_map.items():
            if keyword in major_lower:
                return color
        
        return '#667eea'  # Default color
    
    def scrape_courses_for_major(self, major_id, major_info):
        """Scrape courses for a specific major"""
        logger.info(f"Scraping courses for {major_info['name']}...")
        
        courses = []
        
        try:
            # Try to get courses from major-specific URL
            if major_info.get('url'):
                courses = self.scrape_courses_from_url(major_info['url'])
            else:
                # Try general courses URL with major filter
                courses = self.scrape_courses_from_general_url(major_id)
                
        except Exception as e:
            logger.error(f"Error scraping courses for {major_id}: {e}")
        
        return courses
    
    def scrape_courses_from_url(self, url):
        """Scrape courses from a specific URL"""
        courses = []
        
        try:
            response = self.session.get(url)
            if response.status_code == 200:
                soup = BeautifulSoup(response.content, 'html.parser')
                courses = self.extract_courses_from_soup(soup)
            else:
                # Try with Selenium
                self.setup_selenium()
                self.driver.get(url)
                courses = self.extract_courses_from_selenium()
                
        except Exception as e:
            logger.error(f"Error scraping courses from {url}: {e}")
        
        return courses
    
    def scrape_courses_from_general_url(self, major_id):
        """Scrape courses from general courses URL"""
        courses = []
        
        try:
            # Try different approaches
            search_urls = [
                f"{self.config['courses_url']}?major={major_id}",
                f"{self.config['courses_url']}?program={major_id}",
                f"{self.config['courses_url']}?department={major_id}",
                self.config['courses_url']
            ]
            
            for url in search_urls:
                try:
                    response = self.session.get(url)
                    if response.status_code == 200:
                        soup = BeautifulSoup(response.content, 'html.parser')
                        courses = self.extract_courses_from_soup(soup)
                        if courses:
                            break
                except:
                    continue
                    
        except Exception as e:
            logger.error(f"Error scraping courses from general URL: {e}")
        
        return courses
    
    def extract_courses_from_soup(self, soup):
        """Extract course data from BeautifulSoup object"""
        courses = []
        
        # Common selectors for course listings
        course_selectors = [
            'div.course-item',
            'div.course-card',
            'tr.course-row',
            'li.course',
            'div[class*="course"]'
        ]
        
        for selector in course_selectors:
            elements = soup.select(selector)
            if elements:
                logger.info(f"Found {len(elements)} courses using selector: {selector}")
                for element in elements:
                    course_data = self.extract_course_data(element)
                    if course_data:
                        courses.append(course_data)
                break
        
        return courses
    
    def extract_courses_from_selenium(self):
        """Extract course data using Selenium"""
        courses = []
        
        try:
            # Wait for page to load
            WebDriverWait(self.driver, 10).until(
                EC.presence_of_element_located((By.TAG_NAME, "body"))
            )
            
            # Try different selectors
            selectors = [
                'div[class*="course"]',
                'tr[class*="course"]',
                'li[class*="course"]',
                'div[class*="class"]'
            ]
            
            for selector in selectors:
                try:
                    elements = self.driver.find_elements(By.CSS_SELECTOR, selector)
                    if elements:
                        logger.info(f"Found {len(elements)} courses using selector: {selector}")
                        for element in elements:
                            course_data = self.extract_course_data_selenium(element)
                            if course_data:
                                courses.append(course_data)
                        break
                except Exception as e:
                    logger.warning(f"Selector {selector} failed: {e}")
                    continue
                    
        except Exception as e:
            logger.error(f"Error extracting courses with Selenium: {e}")
        
        return courses
    
    def extract_course_data(self, element):
        """Extract course data from a BeautifulSoup element"""
        try:
            # Extract course code
            code_elem = element.find(['span', 'div', 'td'], class_=re.compile(r'(code|number|id)', re.I))
            if not code_elem:
                code_elem = element.find(['span', 'div', 'td'])
            
            if not code_elem:
                return None
                
            code = code_elem.get_text(strip=True)
            if not code or len(code) < 3:
                return None
            
            # Extract title
            title_elem = element.find(['h1', 'h2', 'h3', 'h4', 'span', 'div'], class_=re.compile(r'(title|name)', re.I))
            if not title_elem:
                title_elem = element.find(['h1', 'h2', 'h3', 'h4', 'span', 'div'])
            
            title = title_elem.get_text(strip=True) if title_elem else f"Course {code}"
            
            # Extract description
            desc_elem = element.find(['p', 'div'], class_=re.compile(r'(desc|summary)', re.I))
            if not desc_elem:
                desc_elem = element.find('p')
            
            description = desc_elem.get_text(strip=True) if desc_elem else f"Course description for {title}"
            
            # Extract credits
            credits_elem = element.find(['span', 'div'], class_=re.compile(r'(credit|unit|hour)', re.I))
            credits = 3  # Default
            if credits_elem:
                credits_text = credits_elem.get_text(strip=True)
                credits_match = re.search(r'(\d+)', credits_text)
                if credits_match:
                    credits = int(credits_match.group(1))
            
            # Extract prerequisites
            prereq_elem = element.find(['span', 'div'], class_=re.compile(r'(prereq|requirement)', re.I))
            prerequisites = prereq_elem.get_text(strip=True) if prereq_elem else "None"
            
            return {
                'code': code,
                'title': title,
                'description': description,
                'credits': credits,
                'prerequisites': prerequisites,
                'offerings': self.create_default_offerings()
            }
            
        except Exception as e:
            logger.warning(f"Error extracting course data: {e}")
            return None
    
    def extract_course_data_selenium(self, element):
        """Extract course data from a Selenium element"""
        try:
            # Extract course code
            code_elem = element.find_element(By.CSS_SELECTOR, 'span, div, td')
            code = code_elem.text.strip()
            
            if not code or len(code) < 3:
                return None
            
            # Extract title
            try:
                title_elem = element.find_element(By.CSS_SELECTOR, 'h1, h2, h3, h4, span, div')
                title = title_elem.text.strip()
            except:
                title = f"Course {code}"
            
            # Extract description
            try:
                desc_elem = element.find_element(By.CSS_SELECTOR, 'p, div')
                description = desc_elem.text.strip()
            except:
                description = f"Course description for {title}"
            
            # Extract credits
            credits = 3  # Default
            try:
                credits_elem = element.find_element(By.CSS_SELECTOR, 'span, div')
                credits_text = credits_elem.text
                credits_match = re.search(r'(\d+)', credits_text)
                if credits_match:
                    credits = int(credits_match.group(1))
            except:
                pass
            
            # Extract prerequisites
            try:
                prereq_elem = element.find_element(By.CSS_SELECTOR, 'span, div')
                prerequisites = prereq_elem.text.strip()
            except:
                prerequisites = "None"
            
            return {
                'code': code,
                'title': title,
                'description': description,
                'credits': credits,
                'prerequisites': prerequisites,
                'offerings': self.create_default_offerings()
            }
            
        except Exception as e:
            logger.warning(f"Error extracting course data: {e}")
            return None
    
    def create_default_offerings(self):
        """Create default course offerings structure"""
        return {
            "2024-2025": {
                "fall": [],
                "winter": [],
                "spring": [],
                "summer": []
            }
        }
    
    def save_data(self, majors_data, courses_data):
        """Save scraped data to JSON files"""
        try:
            # Ensure output directory exists
            os.makedirs(self.config['output_dir'], exist_ok=True)
            
            # Save majors data
            majors_file = os.path.join(self.config['output_dir'], 'majors.json')
            with open(majors_file, 'w', encoding='utf-8') as f:
                json.dump(majors_data, f, indent=2, ensure_ascii=False)
            
            # Save courses data
            courses_file = os.path.join(self.config['output_dir'], 'courses.json')
            with open(courses_file, 'w', encoding='utf-8') as f:
                json.dump(courses_data, f, indent=2, ensure_ascii=False)
            
            logger.info(f"Data saved to {self.config['output_dir']}")
            
        except Exception as e:
            logger.error(f"Error saving data: {e}")
    
    def run_scraper(self):
        """Run the complete scraping process"""
        logger.info("Starting course scraper...")
        
        try:
            # Scrape majors
            majors_data = self.scrape_majors()
            
            # Scrape courses for each major
            courses_data = {}
            for major_id, major_info in majors_data['majors'].items():
                courses = self.scrape_courses_for_major(major_id, major_info)
                courses_data[major_id] = courses
                logger.info(f"Found {len(courses)} courses for {major_info['name']}")
                
                # Add delay between requests
                time.sleep(self.config['request_delay'])
            
            # Save data
            self.save_data(majors_data, courses_data)
            
            logger.info("Scraping completed successfully!")
            
        except Exception as e:
            logger.error(f"Scraping failed: {e}")
        finally:
            self.close_selenium()

def main():
    """Main function to run the scraper"""
    scraper = CourseScraper()
    scraper.run_scraper()

if __name__ == "__main__":
    main()
