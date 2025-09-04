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
