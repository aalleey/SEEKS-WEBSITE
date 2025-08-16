# SEEKS Education System Website

A modern, responsive website for the SEEKS Education System that matches the design from the provided image. Built with HTML5, CSS3, Bootstrap 5, and JavaScript.

## 🎯 Features

### Design & Layout
- **Exact Design Match**: Replicates the SEEKS Education System homepage design
- **Responsive Design**: Fully responsive across all devices (desktop, tablet, mobile)
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support

### Navigation
- **Sticky Header**: Navigation bar with dropdown menus
- **Smooth Scrolling**: Animated navigation between sections
- **Mobile-Friendly**: Collapsible navigation for mobile devices
- **Active States**: Visual feedback for current page/section

### Contact Form
- **Real-time Validation**: Instant feedback on form inputs
- **Form Submission**: Simulated form handling with success messages
- **Field Validation**: Email, phone, name, and message validation
- **User Feedback**: Loading states and success/error messages

### Interactive Elements
- **Action Buttons**: Apply Now and Software Login functionality
- **Admission Button**: Scrolls to contact form when clicked
- **Scroll to Top**: Floating button for easy navigation
- **Hover Effects**: Smooth transitions and visual feedback

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software installation required

### Installation
1. Download or clone the project files
2. Open `index.html` in your web browser
3. The website will load automatically

### File Structure
```
SEEKS/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🎨 Design Elements

### Color Scheme
- **Primary Green**: `#1a5f1a` (Dark green background)
- **Accent Green**: `#28a745` (Bootstrap success green)
- **Purple**: `#6f42c1` (Form elements and buttons)
- **Blue**: `#007bff` (Admission button)
- **White**: `#ffffff` (Text and backgrounds)

### Typography
- **Font Family**: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- **Headings**: Bold weights with proper hierarchy
- **Body Text**: Readable line heights and spacing

### Logo Design
- **Circular Design**: Green border with white background
- **Three Figures**: Representing students/people
- **Text Elements**: "PROUD SUCCEED & LEAD" and "SEEKS"

## 📱 Responsive Breakpoints

- **Desktop**: 992px and above
- **Tablet**: 768px to 991px
- **Mobile**: Below 768px
- **Small Mobile**: Below 576px

## 🔧 Customization

### Colors
To change the color scheme, modify the CSS variables in `styles.css`:
```css
:root {
    --primary-green: #1a5f1a;
    --accent-green: #28a745;
    --purple: #6f42c1;
    --blue: #007bff;
}
```

### Content
- Update text content in `index.html`
- Modify contact information in the header
- Change form options in the select dropdown

### Styling
- Adjust spacing and typography in `styles.css`
- Modify animations and transitions
- Update responsive breakpoints as needed

## 🛠️ Functionality

### Form Handling
The contact form includes:
- **Name validation**: Minimum 2 characters
- **Email validation**: Proper email format
- **Phone validation**: International phone number support
- **Service selection**: Dropdown with predefined options
- **Message validation**: Minimum 10 characters

### Navigation Features
- **Dropdown Menus**: About, Admissions, Academics, Projects, Why SEEKS
- **Smooth Scrolling**: Animated navigation between sections
- **Mobile Menu**: Collapsible navigation for small screens
- **Active States**: Visual feedback for current section

### Interactive Elements
- **Button Hover Effects**: Scale and shadow animations
- **Form Focus States**: Highlighted input fields
- **Loading States**: Spinner animations during form submission
- **Success Messages**: User feedback after form submission

## 🌐 Browser Support

- **Chrome**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+

## 📄 License

This project is created for educational purposes and demonstration of web development skills.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📞 Contact

For questions or support regarding this website template, please refer to the contact form on the website.

---

**Note**: This is a frontend-only implementation. For production use, you would need to:
1. Connect the contact form to a backend service
2. Implement proper form handling and email functionality
3. Add server-side validation
4. Set up proper hosting and domain
5. Configure analytics and tracking
6. Implement SEO optimization
7. Add security measures (CSRF protection, rate limiting, etc.) 