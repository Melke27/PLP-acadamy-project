# VibeLearn - Mini E-Learning Platform

A beautiful, responsive mini e-learning platform built with vanilla HTML, CSS, and JavaScript. This is a local-first application that requires no backend server - all user progress is stored in the browser's localStorage.

![VibeLearn Screenshot](https://via.placeholder.com/800x400/0b1020/e6ebff?text=VibeLearn+Mini+E-Learning+Platform)

## ✨ Features

- **🌙 Modern Dark Theme**: Beautiful gradient backgrounds with a professional dark UI
- **👤 User Authentication**: Simple name-based login with persistent sessions
- **📚 Course Management**: Browse and search through available courses
- **📊 Progress Tracking**: Mark courses as completed and track your learning progress
- **🔍 Search Functionality**: Real-time course search across titles, descriptions, and levels
- **📱 Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **💾 Local Storage**: All data persists locally - no server required
- **⚡ Performance**: Lightweight and fast with vanilla JavaScript

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, or Edge)
- No server or build tools required!

### Installation

1. **Clone or Download**: Get the project files to your local machine
   ```bash
   git clone https://github.com/Melke27/PLP-acadamy-project.git
   cd PLP-acadamy-project/mini-elearning-platform
   ```

2. **Open in Browser**: Simply open `index.html` in your web browser
   - **Option A**: Double-click `index.html`
   - **Option B**: Right-click → "Open with" → your preferred browser
   - **Option C**: Use a local server (optional):
     ```bash
     # Python 3
     python -m http.server 3000
     
     # Node.js (if you have it)
     npx serve
     
     # PHP (if you have it)
     php -S localhost:3000
     ```

3. **Start Learning**: 
   - Enter your name to get started
   - Browse available courses
   - Click on any course to see details
   - Mark courses as completed to track your progress

## 📖 Available Courses

The platform currently includes three beginner-friendly courses:

1. **HTML Basics** (1h 15m)
   - What is HTML?
   - Common tags and elements
   - Semantic HTML structure
   - Forms and inputs

2. **CSS Fundamentals** (1h 30m)
   - Selectors and specificity
   - Box model and layout
   - Flexbox basics
   - Grid overview
   - Responsive design

3. **JavaScript Essentials** (2h 00m)
   - Variables and types
   - Functions and scope
   - DOM manipulation and events
   - Arrays and objects
   - Fetch API overview

## 🏗️ Project Structure

```
mini-elearning-platform/
├── index.html          # Main HTML file
├── app.js              # Application logic
├── styles.css          # Styling and theming
└── README.md          # This file
```

## 🛠️ Technical Details

### Technologies Used

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with CSS Grid, Flexbox, and CSS Custom Properties
- **Vanilla JavaScript**: No frameworks or libraries - pure ES6+ JavaScript
- **LocalStorage API**: For persistent user data and progress tracking

### Key Features Implementation

- **State Management**: Simple reactive state updates
- **Local Persistence**: User preferences and progress stored in browser
- **Responsive Design**: CSS Grid with mobile-first approach
- **Search**: Real-time filtering with case-insensitive matching
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation

## 🎨 Customization

### Adding New Courses

Edit the `courses` array in `app.js`:

```javascript
const courses = [
  {
    id: "unique-course-id",
    title: "Your Course Title",
    level: "Beginner|Intermediate|Advanced",
    duration: "Xh Ym",
    description: "Course description here...",
    lessons: [
      "Lesson 1 title",
      "Lesson 2 title",
      // ... more lessons
    ],
  },
  // ... existing courses
];
```

### Customizing the Theme

Modify CSS custom properties in `styles.css`:

```css
:root {
  --bg: #0b1020;          /* Background color */
  --surface: #121a31;     /* Card/panel background */
  --text: #e6ebff;        /* Primary text color */
  --primary: #7c9fff;     /* Accent color */
  /* ... other variables */
}
```

### Adding New Features

The codebase is modular and easy to extend:

- **User profiles**: Extend the `storage` object
- **Course videos**: Add video URLs to course data
- **Quizzes**: Extend course structure with quiz data
- **Certificates**: Add completion certificates
- **Course ratings**: Add rating system

## 📱 Browser Support

- ✅ Chrome 88+
- ✅ Firefox 85+
- ✅ Safari 14+
- ✅ Edge 88+

## 🤝 Contributing

This is a learning project, but contributions are welcome! Here are some ideas:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### Potential Improvements

- [ ] Add course completion certificates
- [ ] Implement course ratings and reviews
- [ ] Add video support for lessons
- [ ] Create a course creation interface
- [ ] Add quiz functionality
- [ ] Implement user profiles with avatars
- [ ] Add course categories and tags
- [ ] Create a dashboard with learning statistics
- [ ] Add export/import functionality for progress
- [ ] Implement dark/light theme toggle

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built as part of the PLP Academy web development curriculum
- Inspired by modern e-learning platforms like Coursera and Udemy
- Design influenced by contemporary dark theme applications

## 👨‍💻 Author

**Melke27**
- GitHub: [@Melke27](https://github.com/Melke27)
- Project: [PLP Academy Project](https://github.com/Melke27/PLP-acadamy-project)

---

⭐ If you found this project helpful, please give it a star!
