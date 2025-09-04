#!/usr/bin/env python3
"""
Setup script for Course Planner Scraper
"""

import subprocess
import sys
import os
import json

def install_requirements():
    """Install required Python packages"""
    print("Installing required packages...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
        print("✅ Packages installed successfully!")
    except subprocess.CalledProcessError as e:
        print(f"❌ Error installing packages: {e}")
        return False
    return True

def create_config_template():
    """Create a configuration template for the user's school"""
    print("\nCreating configuration template...")
    
    config_template = {
        "school_name": "Your University",
        "base_url": "https://your-university.edu",
        "majors_url": "https://your-university.edu/academics/majors",
        "courses_url": "https://your-university.edu/academics/courses",
        "selenium_timeout": 10,
        "request_delay": 1,
        "output_dir": "../data",
        "majors": {},
        "selectors": {
            "major_card": "div.major-card, div.program-card, li.major-option",
            "major_name": "h3, h4, .title, .name",
            "major_description": "p, .description, .summary",
            "course_item": "div.course-item, tr.course-row, li.course",
            "course_code": ".code, .number, .id",
            "course_title": ".title, .name, h3, h4",
            "course_description": ".description, .summary, p",
            "course_credits": ".credits, .units, .hours"
        }
    }
    
    with open('my_school_config.json', 'w') as f:
        json.dump(config_template, f, indent=2)
    
    print("✅ Configuration template created: my_school_config.json")
    print("   Edit this file with your school's website URLs and CSS selectors")

def create_run_script():
    """Create a simple run script"""
    run_script = '''#!/usr/bin/env python3
"""
Run script for Course Planner Scraper
"""

import json
from simple_scraper import SimpleCourseScraper

def main():
    # Load your school's configuration
    with open('my_school_config.json', 'r') as f:
        config = json.load(f)
    
    # Run the scraper
    scraper = SimpleCourseScraper(config)
    scraper.run_scraper()

if __name__ == "__main__":
    main()
'''
    
    with open('run_scraper.py', 'w') as f:
        f.write(run_script)
    
    print("✅ Run script created: run_scraper.py")

def main():
    """Main setup function"""
    print("🚀 Setting up Course Planner Scraper...")
    
    # Install requirements
    if not install_requirements():
        print("❌ Setup failed. Please install packages manually.")
        return
    
    # Create configuration template
    create_config_template()
    
    # Create run script
    create_run_script()
    
    print("\n✅ Setup completed successfully!")
    print("\n📋 Next steps:")
    print("1. Edit 'my_school_config.json' with your school's website URLs")
    print("2. Run 'python run_scraper.py' to scrape data")
    print("3. Check the '../data' folder for the generated JSON files")
    print("\n📖 For detailed instructions, see the README.md file")

if __name__ == "__main__":
    main()
