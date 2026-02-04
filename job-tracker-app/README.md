# JobTracker Pro - Professional Job Application Tracker

A modern, full-featured job application tracking system built with React, designed to help you manage your job search efficiently.

![JobTracker Pro](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/react-18.2.0-61dafb.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 🚀 Features

- **Dashboard Overview**: Visualize your job search progress with statistics cards
- **Add Applications**: Easy-to-use form for adding new job applications
- **Edit & Update**: Modify existing applications with full edit capabilities
- **Detailed View**: See all information about each application
- **Status Tracking**: Track applications through different stages (Applied, Interviewing, Offer, Rejected)
- **Search & Filter**: Quickly find applications by company, job title, or status
- **Export/Import**: Backup your data by exporting to JSON or import from previous backups
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Local Storage**: All data persists in your browser's localStorage
- **Professional UI**: Clean, modern interface with smooth animations

## 📋 Pages

1. **Dashboard** - Overview with statistics and job list
2. **Add Application** - Form to create new job applications
3. **Edit Application** - Update existing applications
4. **Job Details** - View complete information about an application

## 🛠️ Tech Stack

- **React 18.2** - UI Framework
- **React Router 6** - Client-side routing
- **Context API** - Global state management
- **Tailwind CSS** - Utility-first styling
- **localStorage** - Data persistence

## 📦 Installation

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Setup Steps

1. **Clone or extract the project**
   ```bash
   cd job-tracker-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎯 Usage Guide

### Adding a New Application

1. Click the "Add Application" button on the dashboard
2. Fill in the required fields:
   - Company Name
   - Job Title
   - Application Status
   - Application Date
   - Notes (optional)
3. Click "Add Application" to save

### Editing an Application

1. Click on any job in the dashboard table
2. Click the "Edit" button
3. Update the fields as needed
4. Click "Update Application" to save changes

### Viewing Application Details

1. Click on any job row in the dashboard
2. View all details including:
   - Company and job title
   - Current status
   - Application date
   - Notes
   - Creation and update timestamps

### Searching and Filtering

- Use the search bar to find applications by company name, job title, or notes
- Use the status filter dropdown to view applications by status
- Combine search and filter for precise results

### Export/Import Data

**Export:**
1. Click the "Export" button in the header
2. Your data will be downloaded as a JSON file

**Import:**
1. Click the "Import" button on the dashboard
2. Select a previously exported JSON file
3. Your applications will be restored

## 📁 Project Structure

```
job-tracker-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── common/          # Reusable UI components
│   │   │   ├── Badge.js
│   │   │   ├── Button.js
│   │   │   ├── Card.js
│   │   │   ├── ConfirmDialog.js
│   │   │   ├── EmptyState.js
│   │   │   ├── Input.js
│   │   │   ├── Modal.js
│   │   │   ├── Select.js
│   │   │   ├── TextArea.js
│   │   │   └── Toast.js
│   │   ├── dashboard/       # Dashboard-specific components
│   │   │   ├── JobTable.js
│   │   │   ├── SearchBar.js
│   │   │   └── StatsCard.js
│   │   ├── jobs/            # Job-related components
│   │   │   └── JobForm.js
│   │   └── layout/          # Layout components
│   │       ├── Header.js
│   │       ├── MainLayout.js
│   │       └── Sidebar.js
│   ├── context/
│   │   └── JobContext.js    # Global state management
│   ├── hooks/
│   │   └── useCustomHooks.js # Custom React hooks
│   ├── pages/
│   │   ├── AddJob.js
│   │   ├── Dashboard.js
│   │   ├── EditJob.js
│   │   └── JobDetails.js
│   ├── utils/
│   │   └── helpers.js       # Utility functions
│   ├── App.js               # Main App component
│   ├── index.css            # Global styles
│   └── index.js             # Entry point
├── package.json
├── tailwind.config.js
└── README.md
```

## 🎨 Design Principles

- **Clean Architecture**: Separation of concerns with organized folder structure
- **Reusable Components**: DRY principle with shared UI components
- **Responsive First**: Mobile-friendly design that scales to desktop
- **Accessibility**: Proper semantic HTML and ARIA labels
- **Performance**: Optimized re-renders with React best practices

## 🔒 Data Storage

All job application data is stored in your browser's localStorage under the key `jobTracker_applications`. This means:
- ✅ Your data persists between sessions
- ✅ No backend server required
- ✅ Complete privacy - data never leaves your device
- ⚠️ Data is tied to your browser (export for backup!)

## 🚀 Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm run build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner in interactive watch mode

## 🎨 Customization

### Changing Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: {
    // Your custom colors
  }
}
```

### Modifying Fonts

Update the Google Fonts import in `public/index.html` and `tailwind.config.js`

## 📝 Future Enhancements

- [ ] Add sorting by different criteria
- [ ] Implement data visualization charts
- [ ] Add reminder/notification system
- [ ] Company research links integration
- [ ] Interview preparation checklists
- [ ] Email template generator
- [ ] Resume version tracking

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ by your development team

---

**Happy Job Hunting! 🎯**
