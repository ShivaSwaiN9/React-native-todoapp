# Todo App - React Native

A modern, feature-rich Todo application built with React Native, featuring a beautiful UI, JWT authentication, and comprehensive task management capabilities.

## 📸 Screenshots

App screenshots are located in `src/assets/screens/`:

<table>
  <tr>
    <td align="center">
      <b>Login Screen</b><br/>
      <img src="src/assets/screens/Login.png" width="200"/>
    </td>
    <td align="center">
      <b>Dashboard</b><br/>
      <img src="src/assets/screens/Dashboard.png" width="200"/>
    </td>
    <td align="center">
      <b>Dashboard Swipe</b><br/>
      <img src="src/assets/screens/DahboardSwipe.png" width="200"/>
    </td>
    <td align="center">
      <b>Profile</b><br/>
      <img src="src/assets/screens/Profile.png" width="200"/>
    </td>
  </tr>
</table>

## 🚀 Features

### Authentication
- **JWT-based Authentication** - Secure user authentication
- **Sign Up / Login** - Seamless user registration and login
- **Password Validation** - Minimum 6 characters with visual feedback
- **Password Visibility Toggle** - Eye icon to show/hide password
- **Error Handling** - User-friendly error dialogs for API errors

### Task Management
- **Create Tasks** - Add new tasks with title and description
- **Edit Tasks** - Update existing tasks with edit icon
- **Delete Tasks** - Remove tasks with confirmation dialog
- **Mark Complete** - Toggle task completion status
- **Task Statistics** - View total, completed, and pending tasks with progress bar
- **Search Functionality** - Real-time search across task titles and descriptions
- **Filter Tasks** - Filter by All, Pending, or Completed with visual chips
- **Swipe Actions** - 
  - Swipe right to complete task
  - Swipe left to delete task
- **Pull to Refresh** - Refresh task list by pulling down

### User Interface
- **Modern UI Design** - Built with React Native Paper
- **Animated Splash Screen** - Cool racing card drift animation on app launch
- **Dark Theme Support** - Beautiful purple theme throughout
- **Responsive Design** - Optimized for all screen sizes
- **Smooth Animations** - Fluid transitions and interactions

### User Profile
- **Profile Information** - Display user name, email, and user ID
- **Logout Functionality** - Secure logout with confirmation

## 📱 App Pages

### 1. Splash Screen
- Animated logo entrance with racing card drift effect
- Smooth transitions to main app
- Purple themed background

### 2. Login/Signup Screen
- **Login Mode:**
  - Email and password input
  - Login button
  - Switch to signup option
  
- **Signup Mode:**
  - Name, email, and password input
  - Password validation (minimum 6 characters)
  - Password visibility toggle
  - Signup button
  - Switch to login option

### 3. Dashboard Screen (My Tasks)
- **Task Statistics Card:**
  - Total tasks count
  - Completed tasks count (green)
  - Pending tasks count (orange)
  - Progress bar showing completion percentage

- **Search Bar:**
  - Rounded search input with magnify icon
  - Real-time search filtering
  - Clear button when text is entered
  - Focus border highlight

- **Filter Chips:**
  - All tasks filter (purple when selected)
  - Pending tasks filter (orange when selected)
  - Completed tasks filter (green when selected)
  - Task count badges on each chip
  - Check icon when selected

- **Task List:**
  - Task cards with title and description
  - Checkbox to mark complete/incomplete
  - Edit icon (pencil) for editing tasks
  - Delete icon (trash) for deleting tasks
  - Swipe right to complete
  - Swipe left to delete
  - Empty state message

- **Floating Action Button:**
  - Plus icon to create new tasks
  - Positioned at bottom right

- **Task Creation/Edit Dialog:**
  - Title input field
  - Description input field (optional)
  - Create/Update button
  - Cancel button

### 4. Profile Screen
- User information display:
  - Name
  - Email
  - User ID
- Logout button (red)
- Clean card-based layout

## 🛠️ Tech Stack

### Frontend
- **React Native** 0.82.1
- **TypeScript** - Type-safe development
- **React Native Paper** - Material Design components
- **React Navigation** - Stack and Bottom Tab navigation
- **React Native Gesture Handler** - Swipe actions
- **Axios** - HTTP client for API calls
- **AsyncStorage** - Local storage for authentication

### Backend
- **Express.js** - RESTful API server
- **MySQL** - Database
- **Sequelize** - ORM for database operations
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **express-validator** - Input validation

## 📦 Installation

### Prerequisites
- Node.js >= 20
- React Native development environment set up
- MySQL database
- Android Studio (for Android development)
- Xcode (for iOS development - macOS only)

### Backend Setup

1. Navigate to backend directory:
```sh
cd backend
```

2. Install dependencies:
```sh
npm install
```

3. Configure database in `config/database.js`

4. Create database:
```sh
mysql -u root -p < database/schema.sql
```

5. Start the server:
```sh
npm start
```

The backend will run on `http://localhost:3000`

### Frontend Setup

1. Install dependencies:
```sh
npm install
```

2. For Android, ensure you have:
   - Android SDK installed
   - Android emulator running or device connected via USB

3. For iOS (macOS only):
```sh
cd ios
pod install
cd ..
```

## 🚀 Running the App

### Start Metro Bundler
```sh
npm start
```

### Run on Android
```sh
npm run android
```

### Run on iOS (macOS only)
```sh
npm run ios
```

## 📁 Project Structure

```
Todoapp/
├── src/
│   ├── assets/
│   │   └── images/
│   │       └── slogo.png          # App logo
│   ├── context/
│   │   └── AuthContext.tsx        # Authentication context
│   ├── navigation/
│   │   └── AppNavigator.tsx        # Navigation setup
│   ├── screens/
│   │   ├── SplashScreen.tsx        # Animated splash screen
│   │   ├── LoginScreen.tsx         # Login/Signup screen
│   │   ├── DashboardScreen.tsx     # Main task management
│   │   └── ProfileScreen.tsx       # User profile
│   ├── services/
│   │   └── api.ts                  # API service layer
│   └── types/
│       └── index.ts                # TypeScript types
├── android/                         # Android native code
├── ios/                             # iOS native code
├── App.tsx                          # Root component
└── package.json                     # Dependencies
```

## 🎨 UI Components

- **React Native Paper** - Material Design components
- **Custom Animations** - Smooth transitions and effects
- **Swipeable Cards** - Interactive task cards
- **Filter Chips** - Visual filter selection
- **Progress Indicators** - Task completion tracking
- **Dialogs** - User-friendly alerts and confirmations

## 🔐 Authentication Flow

1. User signs up or logs in
2. JWT token is stored in AsyncStorage
3. Token is sent with each API request
4. Protected routes require valid token
5. Logout clears stored token

## 📊 API Endpoints

### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - User login

### Tasks
- `GET /tasks` - Get all user tasks
- `POST /tasks` - Create new task
- `PUT /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task

## 🎯 Key Features Highlights

- ✅ **Real-time Search** - Instant filtering as you type
- ✅ **Smart Filtering** - Quick access to All/Pending/Completed tasks
- ✅ **Task Statistics** - Visual progress tracking
- ✅ **Swipe Gestures** - Intuitive task management
- ✅ **Beautiful Animations** - Smooth user experience
- ✅ **Error Handling** - Comprehensive error messages
- ✅ **Offline Support** - AsyncStorage for authentication persistence

## 🐛 Troubleshooting

### Android Build Issues
If you encounter Gradle build errors:
```sh
cd android
./gradlew clean
cd ..
npm run android
```

### Metro Bundler Issues
Clear cache and restart:
```sh
npm start -- --reset-cache
```

### Network Connection
For Android emulator, use `adb reverse`:
```sh
adb reverse tcp:3000 tcp:3000
```

## 📝 License

This project is private and proprietary.

## 👨‍💻 Development

Built with ❤️ using React Native and modern web technologies.

---

**Note**: Make sure the backend server is running before testing the app. The app connects to `http://localhost:3000` by default (use `adb reverse` for Android emulator).
