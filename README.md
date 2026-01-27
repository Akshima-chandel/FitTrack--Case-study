![image alt](https://github.com/Akshima-chandel/FitTrack--Case-study/blob/cc950a11d1b75f52df0601b6d3da45af1029a006/Screenshot%202026-01-27%20145658.png).
![image alt](https://github.com/Akshima-chandel/FitTrack--Case-study/blob/7136890fc5dc47fc2e40771f5965691e9abc902c/Screenshot%202026-01-27%20145714.png).
![image alt](https://github.com/Akshima-chandel/FitTrack--Case-study/blob/44008160d5b5dabdece56147140acb7c33fac1fb/Screenshot%202026-01-27%20145729.png).
![image alt](https://github.com/Akshima-chandel/FitTrack--Case-study/blob/ec8c0ea9dccb51eacfa5ea3308ca0208f1db835a/Screenshot%202026-01-27%20145742.png).

# Fitness Tracker Dashboard

A simple fitness tracker web application built with Next.js and React for tracking daily fitness activities, viewing statistics, and providing feedback.

## Features

### 1. Login Page
- User authentication form with email and password fields
- Form validation for required fields
- Remember me checkbox option

### 2. Dashboard
- Display of daily fitness statistics:
  - Steps count (out of 10,000 goal)
  - Calories burned
  - Workout duration in minutes
- Weekly progress bar chart showing steps data
- Visual progress indicators

### 3. Activities
- Add new fitness activities with:
  - Activity type (Running, Cycling, Swimming, Weight Training)
  - Duration in minutes
  - Automatic calorie calculation based on activity type
- View list of logged activities
- Delete activities from the list

### 4. Feedback
- Star rating system (1-5 stars)
- Text feedback input
- Form submission with success message

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Charts:** Recharts

## Project Structure

```
/app
  /page.tsx          # Main page with all sections
  /layout.tsx        # Root layout with metadata
  /globals.css       # Global styles and theme variables

/components
  /navbar.tsx        # Navigation bar component
  /login-section.tsx # Login form section
  /dashboard-section.tsx # Dashboard with stats and chart
  /activities-section.tsx # Activity logging section
  /feedback-section.tsx # Feedback form section
  /ui/*              # shadcn/ui components
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd fitness-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Login:** Enter your email and password to access the dashboard
2. **Dashboard:** View your daily fitness statistics and weekly progress
3. **Activities:** Log new activities and track your workout history
4. **Feedback:** Share your experience and rate the application

## Screenshots

The application includes:
- Responsive navigation bar
- Clean login form
- Statistics cards with progress bars
- Interactive bar chart for weekly data
- Activity logging form with list view
- Simple feedback form with star rating

## License

This project is for educational purposes.

## Author

Student Project - Web Development Course
