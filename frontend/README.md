# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)


# EduBridge Kashmir

## Overview

EduBridge Kashmir is a hybrid career guidance and empowerment platform designed to address the educational challenges facing students in Kashmir. The platform serves as a comprehensive solution to combat declining enrollment in government colleges by providing multilingual career guidance, educational resources, and personalized mentorship. The system targets students, parents, and mentors while being accessible across multiple channels including web, mobile, and offline communication methods like WhatsApp and IVR.

The platform addresses critical issues such as lack of awareness about higher education value, confusion about career streams after Class 10/12, poor awareness of government colleges and scholarships, and social barriers that lead to student dropouts. It aims to ensure equal access to career guidance regardless of location, gender, or economic status.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application uses a traditional server-side rendered architecture with Flask templates and Bootstrap for responsive design. The frontend is built with:
- **Template Engine**: Jinja2 templates with a base template structure for consistent layout
- **CSS Framework**: Bootstrap 5.1.3 for responsive design and component styling
- **Icons**: Font Awesome 6.0.0 for iconography
- **JavaScript**: Vanilla JavaScript for form handling and dynamic interactions
- **CSRF Protection**: Flask-WTF for form security with CSRF tokens

### Backend Architecture
The backend follows a Flask-based MVC pattern with these key components:
- **Web Framework**: Flask with modular route handling
- **Authentication**: Flask-Login for session management with user roles (student, parent, mentor)
- **Form Handling**: WTForms with validation for secure data processing
- **Security**: CSRF protection and password hashing using Werkzeug
- **CORS**: Flask-CORS for cross-origin resource sharing

### Data Storage Solutions
The application uses SQLAlchemy ORM with a flexible database configuration:
- **Primary Database**: Supports PostgreSQL via DATABASE_URL environment variable
- **Fallback Database**: SQLite for development and testing (edubridge.db)
- **ORM**: SQLAlchemy for database abstraction and migrations
- **User Management**: Built-in user model with UserMixin for authentication

### Authentication and Authorization
The system implements role-based access control with:
- **User Types**: Student, Parent, and Mentor roles with different access levels
- **Session Management**: Flask-Login for secure session handling
- **Password Security**: Werkzeug password hashing for secure credential storage
- **Login Protection**: @login_required decorators for protected routes

### Multilingual Support
The platform supports multiple languages to serve Kashmir's diverse population:
- **Supported Languages**: English, Hindi, Urdu, and Kashmiri
- **User Preference**: Language selection during registration
- **Template Support**: Multilingual content in templates and UI

## External Dependencies

### AI and Machine Learning Services
- **OpenAI API**: GPT-based AI mentor functionality for career guidance and question answering
- **Configuration**: API key-based authentication with environment variable management

### Frontend Libraries and Frameworks
- **Bootstrap 5.1.3**: CSS framework for responsive design and components
- **Font Awesome 6.0.0**: Icon library for UI elements
- **jQuery**: Client-side scripting for enhanced interactivity (implied by Bootstrap usage)

### Python Package Dependencies
- **Flask**: Core web framework
- **Flask-SQLAlchemy**: Database ORM integration
- **Flask-Login**: User authentication and session management
- **Flask-CORS**: Cross-origin resource sharing support
- **Flask-WTF**: Form handling and CSRF protection
- **WTForms**: Form validation and rendering
- **Werkzeug**: Password hashing and security utilities
- **python-dotenv**: Environment variable management
- **OpenAI**: Python client for OpenAI API integration
- **Requests**: HTTP client for external API calls

### Environment Configuration
The application uses environment variables for configuration:
- **SESSION_SECRET**: Flask session encryption key
- **DATABASE_URL**: PostgreSQL connection string (optional)
- **OPENAI_API_KEY**: OpenAI API authentication

### Planned Integrations
Based on the project documentation, the platform is designed to support:
- **WhatsApp API**: For chatbot functionality and SMS alerts
- **IVR Systems**: Voice-based toll-free helpline
- **SMS Services**: Deadline and notification alerts
- **Government APIs**: College and scholarship data integration
