# Login and Registration System

## Project Overview

This project is a web-based Login and Registration System developed using HTML, CSS and JavaScript. The main purpose of the project is to provide users with a simple and user-friendly platform where they can create an account, log in using their credentials and access a personal dashboard.

I developed this project to demonstrate my understanding of front-end web development, form validation, user authentication logic, browser storage and navigation between web pages.

## Project Objectives

The main objectives of this project are to:

- Develop a responsive and user-friendly login interface.
- Allow new users to register accounts using their personal details.
- Validate user input during registration and login.
- Implement password visibility and password strength indicators.
- Allow registered users to access a personalised dashboard.
- Provide users with the ability to log out securely from the application.
- Maintain user sessions using browser storage.

## Technologies Used

The project was developed using the following technologies:

| Technology | Purpose |
|---|---|
| HTML5 | Creating the structure of the application. |
| CSS3 | Styling the pages and creating a responsive interface. |
| JavaScript | Implementing application functionality and authentication logic. |
| Web Storage API | Storing registered account information and managing user sessions. |
| Web Crypto API | Generating password hashes for password verification. |

## System Features

### 1. User Registration
New users can create an account by providing their full name, email address and password. The system checks that the required information is provided, verifies password confirmation and prevents duplicate email registrations.

### 2. User Login
Registered users can log in using their email address and password. The system verifies the supplied credentials before granting access to the dashboard.

### 3. Password Strength Indicator
The registration page includes a password strength indicator that evaluates password length, uppercase and lowercase letters, numbers and special characters.

### 4. Password Visibility
Users can toggle password visibility when entering their login or registration details.

### 5. User Dashboard
After successful authentication, users are redirected to a separate dashboard displaying their name and registered email address.

### 6. Session Management
The application supports a Remember Me option and provides a logout function. Users can maintain their login session depending on the selected option.

### 7. Responsive Design
The interface is designed to work on different screen sizes, including desktop computers, tablets and mobile devices.

## Project Structure

The project consists of the following files:

```text
Login-system-app/
│
├── index.html       # Login page
├── register.html    # User registration page
├── dashboard.html   # User dashboard
├── style.css        # Application styling
├── auth.js          # Authentication and application logic
└── README.md        # Project documentation
```

## How to Run the Project

The application can be accessed online through GitHub Pages or run locally.

To run it locally:

1. Download or clone the project repository.
2. Extract the project files if downloaded as a ZIP folder.
3. Open the project folder.
4. Open `index.html` using a modern web browser.
5. Select the Create Account option to register a new user.
6. Log in using the credentials created during registration.

For the best experience, use a modern browser that supports the Web Crypto API.

## Testing

The following functionalities can be tested:

- Creating a new user account.
- Registering with an already existing email address.
- Checking password confirmation.
- Testing password visibility.
- Logging in with correct and incorrect credentials.
- Accessing the dashboard after successful login.
- Checking the Remember Me functionality.
- Logging out and returning to the login page.

## Limitations

This project currently uses browser-based storage instead of a dedicated backend database. Registered accounts are stored locally in the browser and are not synchronised between different devices or browsers.

Although password hashing is implemented using the Web Crypto API, this is a front-end demonstration and should not be considered a production-ready authentication system. A future improvement would be to integrate a backend service and database for secure user management and authentication.

## Future Improvements

Some improvements that could be implemented in future versions include:

- Integrating a MySQL or other database system.
- Developing a backend authentication service.
- Adding an email verification process.
- Implementing password recovery functionality.
- Adding user profile management.
- Introducing administrator functionality.

## Conclusion

Developing this project has helped me gain practical experience in building interactive web applications using HTML, CSS and JavaScript. It has also improved my understanding of form validation, password handling, browser storage and user authentication workflows.

The project provides a foundation that can be expanded into a more advanced user management system in the future.

---

**Project:** Login and Registration System  
**Development Approach:** Front-End Web Development  
**Technologies:** HTML5, CSS3 and JavaScript  
**Hosting Platform:** GitHub Pages
