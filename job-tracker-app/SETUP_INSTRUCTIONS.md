# 🚀 Quick Setup Instructions

Follow these simple steps to get JobTracker Pro running on your machine:

## Step 1: Prerequisites Check ✓

Make sure you have Node.js installed:
```bash
node --version
```
If you see a version number (v14 or higher), you're good to go!

If not, download Node.js from: https://nodejs.org/

## Step 2: Navigate to Project Directory 📁

```bash
cd job-tracker-app
```

## Step 3: Install Dependencies 📦

```bash
npm install
```

This will install all required packages. It might take 2-3 minutes.

## Step 4: Start the Application 🎯

```bash
npm start
```

The application will automatically open in your browser at:
**http://localhost:3000**

If it doesn't open automatically, copy and paste this URL into your browser.

## That's It! 🎉

You should now see the JobTracker Pro dashboard.

## First Steps in the App:

1. Click "Add Application" to create your first job entry
2. Fill in the company name, job title, status, and date
3. Add any notes about the application
4. Click "Add Application" to save

## Troubleshooting 🔧

### Port Already in Use?
If you see an error about port 3000 being in use, you can:
- Close other applications using port 3000
- Or run on a different port:
  ```bash
  PORT=3001 npm start
  ```

### Installation Errors?
Try clearing the npm cache:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Still Having Issues?
1. Make sure you're in the correct directory (`job-tracker-app`)
2. Ensure Node.js version is 14 or higher
3. Check that you have internet connection for downloading packages

## Available Commands:

- **Start Development Server**: `npm start`
- **Build for Production**: `npm run build`
- **Run Tests**: `npm test`

## Features to Explore:

✅ Add job applications with full details
✅ Track status (Applied, Interviewing, Offer, Rejected)
✅ Search and filter your applications
✅ View detailed information for each job
✅ Edit or delete applications
✅ Export your data as JSON
✅ Import previously exported data

---

**Need Help?** Check the main README.md for detailed documentation.

**Happy Job Hunting!** 🎯
