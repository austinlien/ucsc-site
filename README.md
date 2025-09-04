# School Course Planner

A modern, responsive web application that helps students plan their academic journey by selecting their major and viewing all required courses with detailed information about course offerings, professors, ratings, and GPA data.

## Features

- **Flexible Major System**: Easily add new majors through data files or admin interface
- **Dynamic Course Management**: Add courses and professor data without code changes
- **Course Requirements**: View all required courses for your selected major
- **Academic Year/Quarter Filtering**: Filter courses by academic year and quarter
- **Professor Information**: See detailed professor information including:
  - Name and section details
  - Rate My Professor ratings (1-5 stars)
  - Average GPA for the professor
  - Number of reviews
- **Course Details Modal**: Click on any course to see comprehensive information
- **Admin Interface**: Easy-to-use admin panel for managing majors and courses
- **Data Export/Import**: Export and import configuration data
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient design with smooth animations

## How to Use

1. **Open the Website**: Open `index.html` in any modern web browser
2. **Select Your Major**: Click on one of the major cards to view required courses
3. **Filter Courses**: Use the dropdown menus to filter by academic year and quarter
4. **View Course Details**: Click on any course card to see detailed information including all offerings
5. **Compare Professors**: View professor ratings, GPA data, and reviews to make informed decisions

## File Structure

```
school-course-planner/
├── index.html              # Main HTML file
├── admin.html              # Admin interface for managing majors
├── styles.css              # CSS styles and responsive design
├── script.js               # Original JavaScript (legacy)
├── script-new.js           # New flexible JavaScript system
├── admin.js                # Admin interface JavaScript
├── data/
│   ├── majors.json         # Major definitions and metadata
│   ├── courses.json        # Course data for all majors
│   └── config.json         # Application configuration
├── ADDING_MAJORS.md        # Guide for adding new majors
└── README.md               # This documentation file
```

## Customization

### Adding New Majors

#### Method 1: Using Admin Interface (Recommended)

1. Open `admin.html` in your browser
2. Use the "Add New Major" form to add major information
3. Use the "Add Course to Major" form to add courses
4. Export the data to update your JSON files

#### Method 2: Direct File Editing

1. **Add Major Information**: Edit `data/majors.json`
2. **Add Course Data**: Edit `data/courses.json`
3. **Update Configuration**: Edit `data/config.json` if needed

See `ADDING_MAJORS.md` for detailed instructions and examples.

### Example: Adding Mathematics Major

**Step 1: Add to `data/majors.json`**
```json
"mathematics": {
    "name": "Mathematics",
    "icon": "fas fa-calculator",
    "description": "Advanced mathematical concepts and problem-solving",
    "color": "#e74c3c"
}
```

**Step 2: Add to `data/courses.json`**
```json
"mathematics": [
    {
        "code": "MATH101",
        "title": "Calculus I",
        "description": "Introduction to differential calculus...",
        "credits": 4,
        "prerequisites": "MATH100 or placement test",
        "offerings": {
            "2024-2025": {
                "fall": [
                    {
                        "section": "A",
                        "time": "MWF 9:00-9:50 AM",
                        "professor": {
                            "name": "Dr. John Smith",
                            "rating": 4.3,
                            "gpa": 3.2,
                            "reviews": 145
                        }
                    }
                ]
            }
        }
    }
]
```

### Adding New Courses

Add courses to the existing major's array in `data/courses.json`. Each course needs:
- `code`: Course code (e.g., "CS101")
- `title`: Course title
- `description`: Course description
- `credits`: Number of credit hours
- `prerequisites`: Prerequisite courses
- `offerings`: Course offerings by year and quarter

Use the admin interface at `admin.html` for the easiest way to add courses.

### Styling Customization

Edit `styles.css` to customize:
- Colors: Change the gradient backgrounds and accent colors
- Fonts: Modify the font family and sizes
- Layout: Adjust grid layouts and spacing
- Animations: Customize hover effects and transitions

## Data Integration

The current implementation uses sample data. To integrate with real data:

1. **Database Integration**: Replace the `majorData` object with API calls to your school's database
2. **Rate My Professor API**: Integrate with Rate My Professor's API for real professor ratings
3. **GPA Data**: Connect to your school's system to get real GPA data
4. **Course Catalog**: Import course data from your school's course catalog system

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Future Enhancements

- User accounts and saved course plans
- Course scheduling and conflict detection
- Integration with school registration systems
- Mobile app version
- Advanced filtering options
- Course recommendation system
- Social features for course reviews

## Support

For questions or issues, please refer to the code comments or create an issue in your project repository.

---

**Note**: This is a demonstration website with sample data. For production use, integrate with your school's actual course and professor data systems.
