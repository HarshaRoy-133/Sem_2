# 📅 Beautiful Event Calendar Application

A fully functional, beautifully designed calendar application built with React, featuring a clean UI with smooth animations and a modern gradient design.

## ✨ Features

- **📅 Calendar View** - Interactive calendar grid with month navigation
- **➕ Add Events** - Create new events with title, date, time, and description
- **🔗 Event Details** - View detailed information about any event
- **🗑️ Delete Events** - Remove events you no longer need
- **💾 Local Storage** - All events are automatically saved to browser storage
- **✨ Beautiful Animations** - Smooth transitions and interactive effects
- **📱 Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **🎨 Modern UI** - Gradient colors with smooth hover effects

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd latest
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## 📁 Project Structure

```
src/
├── App.jsx                          # Main application component with routing
├── App.css                          # App layout styles
├── Header.jsx                       # Navigation header
├── Footer.jsx                       # Footer component
├── CalendarView.jsx                 # Main calendar display
├── EventForm.jsx                    # Event creation form
├── EventDetails.jsx                 # Event details page
├── index.css                        # Global styles
├── main.jsx                         # App entry point
└── styles/
    ├── Global.css                   # Global styles & animations
    ├── Header.css                   # Header styling
    ├── Footer.css                   # Footer styling
    ├── CalendarView.css             # Calendar grid styling
    ├── EventForm.css                # Form styling
    └── EventDetails.css             # Event details styling
```

## 🎯 Component Overview

### CalendarView.jsx
Displays the calendar grid with:
- Month navigation (previous/next buttons)
- Current date highlighting
- Event indicators on calendar days
- Event counts on each day
- Month and year display

### EventForm.jsx
Form for creating new events with:
- Title input (required, max 100 chars)
- Date picker (required)
- Time picker (optional)
- Description textarea (optional, max 500 chars)
- Form validation
- Character counter

### EventDetails.jsx
Shows detailed event information:
- Event title
- Date and time
- Description
- Event ID
- Delete event button
- Navigation back to calendar

### Header.jsx
Navigation component with:
- App title with calendar icon
- Links to Calendar View and Add Event
- Smooth hover animations
- Sticky positioning

### Footer.jsx
Footer displaying:
- Copyright information
- Quick links

## 🎨 Design Features

### Color Palette
- Primary: `#667eea` (Purple Blue)
- Secondary: `#764ba2` (Purple)
- Accent: `#f093fb` (Pink)
- Success: `#10b981` (Green)
- Danger: `#ef4444` (Red)

### Animations
- **fadeIn** - Smooth opacity transition
- **slideInLeft** - Slide from left
- **slideInRight** - Slide from right
- **scaleIn** - Scale up entrance
- **float** - Floating motion
- **glow** - Pulsing glow effect
- **pulse** - Opacity pulse

### Responsive Breakpoints
- Desktop: 1024px+
- Tablet: 768px - 1024px
- Mobile: < 768px

## 💾 Data Management

Events are stored in browser's localStorage with the following structure:

```javascript
{
  id: 1234567890,
  title: "Event Title",
  date: "2026-02-26",
  time: "14:30",
  description: "Event description..."
}
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Event Object Structure

```javascript
{
  id: number,               // Unique identifier (timestamp)
  title: string,            // Event title (1-100 chars)
  date: string,             // Date in format: YYYY-MM-DD
  time: string,             // Time in format: HH:mm
  description: string       // Optional description (0-500 chars)
}
```

## 🎓 Learning Outcomes

This project demonstrates:
- React Hooks (useState, useEffect)
- React Router for navigation
- Component composition
- CSS Grid and Flexbox
- CSS Animations and Transitions
- Form handling and validation
- Local Storage API
- Responsive Design
- Modern CSS practices

## 📱 Mobile Features

- Touch-friendly buttons and inputs
- Optimized column layout for smaller screens
- Swipe-friendly navigation
- Readable font sizes
- Proper spacing and padding

## 🚀 Performance Optimizations

- Lightweight CSS with no external dependencies
- Smooth animations using transform and opacity
- Efficient re-renders with React hooks
- LocalStorage for instant data persistence
- No unnecessary API calls

## 💡 Tips for Extended Features

To add more features, consider:
- Event reminders/notifications
- Event recurrence (daily, weekly, monthly)
- Event categories/colors
- Search and filter functionality
- Export calendar to ICS format
- Dark mode toggle
- Multiple calendar views (week, day)
- Event sharing

## 🤝 Contributing

Feel free to fork this project and enhance it with additional features!

## 📄 License

This project is open source and available for personal and commercial use.

---

**Built with ❤️ using React + Vite**

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
