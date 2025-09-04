# Course Planner Web Scraper

This scraper automatically extracts course and major data from your school's website and updates your Course Planner application.

## 🚀 Quick Start

### 1. Setup
```bash
cd scraper
python setup.py
```

### 2. Configure for Your School
Edit `my_school_config.json` with your school's information:

```json
{
  "school_name": "Your University",
  "base_url": "https://your-university.edu",
  "majors_url": "https://your-university.edu/academics/majors",
  "courses_url": "https://your-university.edu/academics/courses",
  "selectors": {
    "major_card": "div.major-card",
    "major_name": "h3",
    "major_description": "p",
    "course_item": "div.course-item",
    "course_code": ".code",
    "course_title": ".title",
    "course_description": ".description",
    "course_credits": ".credits"
  }
}
```

### 3. Run the Scraper
```bash
python run_scraper.py
```

## 🔧 Configuration Guide

### Finding the Right Selectors

1. **Open your school's website** in a web browser
2. **Right-click** on a major card and select "Inspect Element"
3. **Look for the HTML structure** and identify the CSS selectors

#### Example: Major Card Structure
```html
<div class="major-card">
  <h3 class="title">Computer Science</h3>
  <p class="description">Study of computing and programming</p>
  <a href="/cs-requirements">View Requirements</a>
</div>
```

For this structure, you would use:
- `major_card`: `"div.major-card"`
- `major_name`: `"h3.title"`
- `major_description`: `"p.description"`

#### Example: Course Listing Structure
```html
<div class="course-item">
  <span class="code">CS101</span>
  <h4 class="title">Introduction to Programming</h4>
  <p class="description">Learn basic programming concepts</p>
  <span class="credits">4 credits</span>
</div>
```

For this structure, you would use:
- `course_item`: `"div.course-item"`
- `course_code`: `"span.code"`
- `course_title`: `"h4.title"`
- `course_description`: `"p.description"`
- `course_credits`: `"span.credits"`

### Common Selector Patterns

| Element | Common Selectors |
|---------|------------------|
| Major Cards | `div.major-card`, `div.program-card`, `li.major-option` |
| Major Names | `h3`, `h4`, `.title`, `.name` |
| Major Descriptions | `p`, `.description`, `.summary` |
| Course Items | `div.course-item`, `tr.course-row`, `li.course` |
| Course Codes | `.code`, `.number`, `.id` |
| Course Titles | `.title`, `.name`, `h3`, `h4` |
| Course Descriptions | `.description`, `.summary`, `p` |
| Course Credits | `.credits`, `.units`, `.hours` |

## 🎯 School-Specific Examples

### Example 1: University of California System
```json
{
  "school_name": "UC Berkeley",
  "base_url": "https://www.berkeley.edu",
  "majors_url": "https://admissions.berkeley.edu/majors",
  "courses_url": "https://classes.berkeley.edu",
  "selectors": {
    "major_card": "div.major-item",
    "major_name": "h3.major-title",
    "major_description": "p.major-description",
    "course_item": "tr.course-row",
    "course_code": "td.course-code",
    "course_title": "td.course-title",
    "course_description": "td.course-description",
    "course_credits": "td.course-credits"
  }
}
```

### Example 2: State University System
```json
{
  "school_name": "State University",
  "base_url": "https://www.stateuniversity.edu",
  "majors_url": "https://www.stateuniversity.edu/academics/programs",
  "courses_url": "https://www.stateuniversity.edu/catalog/courses",
  "selectors": {
    "major_card": "div.program-card",
    "major_name": "h4.program-name",
    "major_description": "p.program-summary",
    "course_item": "div.course-listing",
    "course_code": "span.course-number",
    "course_title": "h5.course-title",
    "course_description": "p.course-description",
    "course_credits": "span.credit-hours"
  }
}
```

## 🔍 Troubleshooting

### Common Issues

1. **No majors found**
   - Check if the `majors_url` is correct
   - Verify the `major_card` selector
   - Try different selectors like `div[class*="major"]`

2. **No courses found**
   - Check if the `courses_url` is correct
   - Verify the `course_item` selector
   - Some schools require authentication or have dynamic loading

3. **Incorrect data extraction**
   - Inspect the HTML structure more carefully
   - Try more specific selectors
   - Check if the page loads dynamically (may need Selenium)

### Debug Mode

Add debug output to see what's being found:

```python
# In simple_scraper.py, add this after finding elements:
print(f"Found {len(major_elements)} major elements")
for i, elem in enumerate(major_elements[:3]):  # Show first 3
    print(f"Element {i}: {elem.get_text(strip=True)[:100]}...")
```

## 🚀 Advanced Usage

### Using Selenium for Dynamic Content

If your school's website loads content dynamically with JavaScript, use the full scraper:

```bash
python course_scraper.py
```

This will use Selenium to handle JavaScript-rendered content.

### Scheduled Updates

Create a scheduled task to run the scraper regularly:

```python
# In a separate file: scheduler.py
import schedule
import time
from run_scraper import main

# Run every Monday at 9 AM
schedule.every().monday.at("09:00").do(main)

while True:
    schedule.run_pending()
    time.sleep(60)
```

### Custom Data Processing

You can modify the scraper to process data differently:

```python
def custom_process_course(course_data):
    # Add custom processing here
    course_data['difficulty'] = 'Unknown'
    course_data['prerequisites'] = course_data['prerequisites'].replace('Prerequisites:', '')
    return course_data
```

## 📁 Output

The scraper generates two files in the `../data` directory:

- `majors.json` - Major information and metadata
- `courses.json` - Course data for each major

These files are automatically used by your Course Planner application.

## 🆘 Getting Help

1. **Check the logs** - The scraper prints detailed information about what it finds
2. **Inspect HTML** - Use browser developer tools to understand the page structure
3. **Try different selectors** - Start with broad selectors and narrow them down
4. **Test with a small sample** - Modify the scraper to only process a few items first

## 🔄 Updating Your Course Planner

After running the scraper:

1. The data files are automatically updated
2. Refresh your Course Planner application
3. New majors and courses will appear automatically
4. No code changes needed!

## 📝 Notes

- The scraper respects robots.txt and adds delays between requests
- Some schools may block automated requests - contact them if needed
- Always test with a small sample first
- Keep your configuration file updated as the website changes
