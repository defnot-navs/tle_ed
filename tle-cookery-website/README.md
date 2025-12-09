# TLE-Cookery High School Website

A comprehensive, mobile-friendly educational website covering TLE-Cookery curriculum for Grade 9 and Grade 10 high school students.

## Features

### 🎓 Dynamic Grade Selection
- Toggle between Grade 9 and Grade 10 content
- Content automatically switches based on selected grade
- Remembers your grade preference using localStorage

### 📱 Mobile-Friendly Design
- Fully responsive layout for all devices
- Touch-friendly buttons and navigation
- Optimized grid layouts for mobile, tablet, and desktop

### 🍳 Comprehensive Content

#### Grade 9 Topics:
- Kitchen Safety & Sanitation
- Kitchen Tools & Equipment
- Basic Cooking Techniques
- Basic Food Preparation
- Nutrition Fundamentals
- Table Setting & Service

#### Grade 10 Topics:
- Advanced Cooking Techniques
- Menu Planning & Costing
- Baking & Pastry
- International Cuisine
- Professional Kitchen Operations
- Food Presentation & Plating
- TESDA Competency Standards

### 🚀 Interactive Features
- **Search Functionality**: Search for topics, recipes, or techniques across the content
- **Scroll-to-Top Button**: Quick navigation back to the top
- **Progress Bar**: Visual indicator showing scroll progress
- **Keyboard Shortcuts**: Press `1` for Grade 9, `2` for Grade 10
- **Print Functionality**: Print grade-specific content for offline study
- **Smooth Animations**: Fade-in effects and smooth transitions
- **Recipe Cards**: Interactive cards for common recipes
- **Discussion Topics**: Common classroom discussion points

## File Structure

```
tle-cookery-website/
│
├── index.html          # Main HTML file with all content
├── styles.css          # Responsive CSS styling
├── script.js           # Dynamic JavaScript functionality
└── README.md           # Documentation (this file)
```

## How to Use

1. **Open the Website**
   - Simply open `index.html` in any modern web browser
   - No server or installation required

2. **Select Your Grade**
   - Click on "Grade 9" or "Grade 10" button at the top
   - Content will dynamically switch
   - Your selection is saved for your next visit

3. **Search Content**
   - Use the search bar to find specific topics
   - Results are filtered in real-time

4. **Navigate**
   - Scroll through the content sections
   - Use the scroll-to-top button for quick navigation
   - Watch the progress bar to see your reading progress

5. **Print Content**
   - Click the print button at the bottom of each grade's content
   - Optimized print layout for study materials

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers (iOS Safari, Chrome Mobile, etc.)

## Features Breakdown

### Visual Design
- Modern gradient backgrounds
- Color-coded sections
- Intuitive card-based layout
- Professional typography

### Accessibility
- High contrast colors
- Readable font sizes
- Clear section headings
- Keyboard navigation support

### Performance
- Lightweight (no external dependencies)
- Fast loading times
- Smooth animations
- Efficient DOM manipulation

## Educational Content Includes

- Course overviews
- Key learning topics
- Practical skills demonstrations
- Common recipes by grade level
- Safety protocols and tips
- Assessment methods
- Discussion topics
- Career guidance (Grade 10)
- TESDA competency alignment (Grade 10)

## Customization

To customize the website:

1. **Colors**: Edit CSS variables in `styles.css`:
   ```css
   :root {
       --primary-color: #ff6b35;
       --secondary-color: #f7931e;
       /* ... other colors */
   }
   ```

2. **Content**: Edit the HTML in `index.html`
   - Find the `#grade-9-content` or `#grade-10-content` sections
   - Add or modify content as needed

3. **Functionality**: Edit `script.js` to add new features

## Technical Details

- Pure HTML5, CSS3, and JavaScript (no frameworks)
- Uses CSS Grid and Flexbox for layouts
- LocalStorage for saving preferences
- Intersection Observer for scroll animations
- Media queries for responsive design

## Future Enhancements

Potential additions:
- Video tutorials
- Interactive quizzes
- Recipe calculator
- Student portfolio section
- Teacher resources
- Downloadable worksheets
- Multi-language support

## Credits

Developed as an educational resource for TLE-Cookery high school students in the Philippines.

## License

Free to use for educational purposes.

---

**Note**: This is a static website meant for educational purposes. Content is hardcoded and comprehensive, covering typical TLE-Cookery discussions for both Grade 9 and Grade 10 students.

## Support

For questions or issues:
- Review the code comments in the source files
- Check browser console for any JavaScript errors
- Ensure JavaScript is enabled in your browser

---

🍳 **Happy Cooking and Learning!** 👨‍🍳👩‍🍳
