#!/usr/bin/env python3
"""
Simple Course Scraper - Easy to customize for specific school websites
"""

import requests
import json
import re
from bs4 import BeautifulSoup
import time
import os
from urllib.parse import urljoin, urlparse

class SimpleCourseScraper:
    def __init__(self, school_config):
        self.config = school_config
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        })
        
    def scrape_majors(self):
        """Scrape majors from the school website"""
        print(f"Scraping majors from: {self.config['majors_url']}")
        
        try:
            response = self.session.get(self.config['majors_url'])
            response.raise_for_status()
            
            soup = BeautifulSoup(response.content, 'html.parser')
            majors = {}
            
            # Find major elements using configured selectors
            major_elements = soup.select(self.config['selectors']['major_card'])
            
            print(f"Found {len(major_elements)} major elements")
            
            for element in major_elements:
                major_data = self.extract_major_data(element)
                if major_data:
                    majors[major_data['id']] = major_data
                    print(f"  - {major_data['name']}")
            
            return {"majors": majors}
            
        except Exception as e:
            print(f"Error scraping majors: {e}")
            return {"majors": {}}
    
    def extract_major_data(self, element):
        """Extract major data from an HTML element"""
        try:
            # Extract name
            name_elem = element.select_one(self.config['selectors']['major_name'])
            if not name_elem:
                return None
                
            name = name_elem.get_text(strip=True)
            if not name:
                return None
            
            # Create ID from name
            major_id = re.sub(r'[^a-z0-9-]', '-', name.lower())
            major_id = re.sub(r'-+', '-', major_id).strip('-')
            
            # Extract description
            desc_elem = element.select_one(self.config['selectors']['major_description'])
            description = desc_elem.get_text(strip=True) if desc_elem else f"Study of {name.lower()}"
            
            # Extract link
            link_elem = element.find('a')
            url = link_elem.get('href') if link_elem else None
            if url and not url.startswith('http'):
                url = urljoin(self.config['base_url'], url)
            
            return {
                'id': major_id,
                'name': name,
                'description': description,
                'icon': self.get_icon_for_major(name),
                'color': self.get_color_for_major(name),
                'url': url
            }
            
        except Exception as e:
            print(f"Error extracting major data: {e}")
            return None
    
    def scrape_courses_for_major(self, major_id, major_info):
        """Scrape courses for a specific major"""
        print(f"Scraping courses for {major_info['name']}...")
        
        courses = []
        
        # Try major-specific URL first
        if major_info.get('url'):
            courses = self.scrape_courses_from_url(major_info['url'])
        
        # If no courses found, try general courses URL
        if not courses:
            courses = self.scrape_courses_from_general_url(major_id)
        
        print(f"  Found {len(courses)} courses")
        return courses
    
    def scrape_courses_from_url(self, url):
        """Scrape courses from a specific URL"""
        try:
            response = self.session.get(url)
            response.raise_for_status()
            
            soup = BeautifulSoup(response.content, 'html.parser')
            courses = []
            
            # Find course elements
            course_elements = soup.select(self.config['selectors']['course_item'])
            
            for element in course_elements:
                course_data = self.extract_course_data(element)
                if course_data:
                    courses.append(course_data)
            
            return courses
            
        except Exception as e:
            print(f"Error scraping courses from {url}: {e}")
            return []
    
    def scrape_courses_from_general_url(self, major_id):
        """Scrape courses from general courses URL"""
        try:
            # Try different URL patterns
            search_urls = [
                f"{self.config['courses_url']}?major={major_id}",
                f"{self.config['courses_url']}?program={major_id}",
                f"{self.config['courses_url']}?department={major_id}",
                self.config['courses_url']
            ]
            
            for url in search_urls:
                try:
                    response = self.session.get(url)
                    response.raise_for_status()
                    
                    soup = BeautifulSoup(response.content, 'html.parser')
                    course_elements = soup.select(self.config['selectors']['course_item'])
                    
                    if course_elements:
                        courses = []
                        for element in course_elements:
                            course_data = self.extract_course_data(element)
                            if course_data and self.is_course_for_major(course_data, major_id):
                                courses.append(course_data)
                        
                        if courses:
                            return courses
                            
                except Exception as e:
                    print(f"Error with URL {url}: {e}")
                    continue
            
            return []
            
        except Exception as e:
            print(f"Error scraping courses from general URL: {e}")
            return []
    
    def extract_course_data(self, element):
        """Extract course data from an HTML element"""
        try:
            # Extract course code
            code_elem = element.select_one(self.config['selectors']['course_code'])
            if not code_elem:
                return None
                
            code = code_elem.get_text(strip=True)
            if not code or len(code) < 3:
                return None
            
            # Extract title
            title_elem = element.select_one(self.config['selectors']['course_title'])
            title = title_elem.get_text(strip=True) if title_elem else f"Course {code}"
            
            # Extract description
            desc_elem = element.select_one(self.config['selectors']['course_description'])
            description = desc_elem.get_text(strip=True) if desc_elem else f"Course description for {title}"
            
            # Extract credits
            credits_elem = element.select_one(self.config['selectors']['course_credits'])
            credits = 3  # Default
            if credits_elem:
                credits_text = credits_elem.get_text(strip=True)
                credits_match = re.search(r'(\d+)', credits_text)
                if credits_match:
                    credits = int(credits_match.group(1))
            
            # Extract prerequisites
            prereq_elem = element.find(['span', 'div'], string=re.compile(r'prereq|requirement', re.I))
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
            print(f"Error extracting course data: {e}")
            return None
    
    def is_course_for_major(self, course_data, major_id):
        """Check if a course belongs to a specific major"""
        # Simple heuristic: check if course code contains major abbreviation
        major_abbrevs = {
            'computer-science': ['cs', 'cse', 'comp'],
            'business': ['bus', 'mgmt', 'mkt'],
            'engineering': ['eng', 'ece', 'me'],
            'mathematics': ['math', 'calc'],
            'biology': ['bio', 'biol'],
            'psychology': ['psy', 'psych'],
            'english': ['eng', 'lit']
        }
        
        if major_id in major_abbrevs:
            course_code_lower = course_data['code'].lower()
            return any(abbrev in course_code_lower for abbrev in major_abbrevs[major_id])
        
        return True  # Default to including all courses
    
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
        
        return 'fas fa-graduation-cap'
    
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
        
        return '#667eea'
    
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
            
            print(f"Data saved to {self.config['output_dir']}")
            
        except Exception as e:
            print(f"Error saving data: {e}")
    
    def run_scraper(self):
        """Run the complete scraping process"""
        print("Starting simple course scraper...")
        
        # Scrape majors
        majors_data = self.scrape_majors()
        
        # Scrape courses for each major
        courses_data = {}
        for major_id, major_info in majors_data['majors'].items():
            courses = self.scrape_courses_for_major(major_id, major_info)
            courses_data[major_id] = courses
            
            # Add delay between requests
            time.sleep(self.config['request_delay'])
        
        # Save data
        self.save_data(majors_data, courses_data)
        
        print("Scraping completed successfully!")
        print(f"Found {len(majors_data['majors'])} majors")
        print(f"Total courses: {sum(len(courses) for courses in courses_data.values())}")

def main():
    """Main function to run the scraper"""
    # Load configuration
    with open('scraper_config.json', 'r') as f:
        config = json.load(f)
    
    scraper = SimpleCourseScraper(config)
    scraper.run_scraper()

if __name__ == "__main__":
    main()
