# Adding New Majors to Course Planner

This guide explains how to easily add new majors to the Course Planner application using the new flexible data structure.

## Quick Start (Using Admin Interface)

1. **Open the Admin Interface**: Navigate to `admin.html` in your browser
2. **Add Major**: Fill out the "Add New Major" form with:
   - Major ID (URL-friendly, e.g., "mathematics")
   - Major Name (e.g., "Mathematics")
   - Icon Class (FontAwesome, e.g., "fas fa-calculator")
   - Description
   - Color (hex code)
3. **Add Courses**: Use the "Add Course to Major" form to add courses
4. **Export Data**: Use the export feature to get the updated JSON files

## Manual Method (Direct File Editing)

### Step 1: Add Major Information

Edit `data/majors.json` and add your new major:

```json
{
  "majors": {
    "mathematics": {
      "name": "Mathematics",
      "icon": "fas fa-calculator",
      "description": "Advanced mathematical concepts and problem-solving",
      "color": "#e74c3c"
    }
  }
}
```

### Step 2: Add Course Data

Edit `data/courses.json` and add courses for your major:

```json
{
  "mathematics": [
    {
      "code": "MATH101",
      "title": "Calculus I",
      "description": "Introduction to differential calculus, limits, and continuity.",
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
          ],
          "spring": [
            {
              "section": "A",
              "time": "TTH 10:00-11:15 AM",
              "professor": {
                "name": "Prof. Jane Doe",
                "rating": 4.1,
                "gpa": 3.4,
                "reviews": 98
              }
            }
          ]
        }
      }
    }
  ]
}
```

### Step 3: Update Configuration (Optional)

Edit `data/config.json` to add new academic years or quarters if needed:

```json
{
  "academicYears": [
    "2024-2025",
    "2023-2024",
    "2025-2026"
  ],
  "quarters": [
    "fall",
    "winter",
    "spring", 
    "summer"
  ]
}
```

## Data Structure Reference

### Major Object
```json
{
  "major-id": {
    "name": "Display Name",
    "icon": "fas fa-icon-name",
    "description": "Brief description",
    "color": "#hex-color"
  }
}
```

### Course Object
```json
{
  "code": "COURSE101",
  "title": "Course Title",
  "description": "Detailed course description",
  "credits": 3,
  "prerequisites": "Prerequisite courses or 'None'",
  "offerings": {
    "academic-year": {
      "quarter": [
        {
          "section": "A",
          "time": "MWF 9:00-9:50 AM",
          "professor": {
            "name": "Professor Name",
            "rating": 4.5,
            "gpa": 3.3,
            "reviews": 100
          }
        }
      ]
    }
  }
}
```

## FontAwesome Icons

Common icons for different majors:

- **Mathematics**: `fas fa-calculator`, `fas fa-square-root-alt`
- **Physics**: `fas fa-atom`, `fas fa-flask`
- **Chemistry**: `fas fa-vial`, `fas fa-flask`
- **History**: `fas fa-landmark`, `fas fa-scroll`
- **Art**: `fas fa-palette`, `fas fa-paint-brush`
- **Music**: `fas fa-music`, `fas fa-guitar`
- **Medicine**: `fas fa-stethoscope`, `fas fa-heartbeat`
- **Law**: `fas fa-gavel`, `fas fa-balance-scale`
- **Education**: `fas fa-chalkboard-teacher`, `fas fa-graduation-cap`
- **Nursing**: `fas fa-user-nurse`, `fas fa-heart`

## Color Suggestions

Here are some good color combinations for different majors:

- **Mathematics**: `#e74c3c` (Red)
- **Physics**: `#3498db` (Blue)
- **Chemistry**: `#9b59b6` (Purple)
- **Biology**: `#27ae60` (Green)
- **History**: `#f39c12` (Orange)
- **Art**: `#e67e22` (Dark Orange)
- **Music**: `#8e44ad` (Dark Purple)
- **Medicine**: `#e74c3c` (Red)
- **Law**: `#34495e` (Dark Gray)
- **Education**: `#16a085` (Teal)

## Best Practices

1. **Major IDs**: Use lowercase letters, numbers, and hyphens only
2. **Course Codes**: Follow your institution's naming convention
3. **Descriptions**: Keep them concise but informative
4. **Prerequisites**: Use "None" for courses with no prerequisites
5. **Professor Data**: Include realistic ratings and GPA data
6. **Offerings**: Add offerings for all quarters when possible

## Testing Your Changes

1. Open `index.html` in your browser
2. Verify your new major appears in the major selection grid
3. Click on your major to see the courses
4. Test the course modal to ensure all data displays correctly
5. Check different quarters and academic years

## Troubleshooting

### Major Not Appearing
- Check that the major ID matches exactly in both `majors.json` and `courses.json`
- Verify JSON syntax is correct (use a JSON validator)
- Check browser console for errors

### Courses Not Loading
- Ensure the major ID in `courses.json` matches the major ID in `majors.json`
- Verify course data structure is correct
- Check that offerings data is properly nested

### Styling Issues
- Verify the color hex code is valid
- Check that the FontAwesome icon class exists
- Ensure the icon class includes the correct prefix (`fas`, `far`, `fab`)

## Advanced Customization

### Adding Custom Styling
You can add custom CSS for specific majors by targeting the data attribute:

```css
.major-card[data-major="mathematics"] {
    background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
}
```

### Adding Major-Specific Features
You can extend the JavaScript to add major-specific functionality by checking the `selectedMajor` variable in the `CoursePlanner` class.

## Support

If you encounter issues:
1. Check the browser console for error messages
2. Validate your JSON files using an online JSON validator
3. Compare your data structure with existing majors
4. Test with a simple major first before adding complex course data
