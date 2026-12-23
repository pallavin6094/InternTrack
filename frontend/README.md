# InternTrack – Internship Application Tracker

## 1. Project Overview

InternTrack is a MERN stack web application developed to help students and job seekers manage their internship applications in one place.

Users can add internship details, track application status, update information, search applications, and monitor upcoming deadlines through a simple dashboard.

## 2. Features

- **Dashboard:** Displays total applications, active pipeline, interviews, offers, response rate and offer rate.
- **Add Applications:** Add company name, job role, location, stipend, application date, deadline and other details.
- **Manage Applications:** View, edit and delete internship applications.
- **Status Updates:** Update application status directly from the application list.
- **Search and Filters:** Search by company, role, location or notes. Filter by status, work mode and priority.
- **Sorting:** Sort applications by date, company name, deadline and recently updated.
- **Deadline Tracking:** View upcoming application deadlines.
- **Responsive Design:** Supports desktop and mobile screens.
- **Validation and Error Handling:** Includes frontend validation, backend validation and API error handling.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development server and build tool |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modelling and validation |
| CSS | Styling and responsive design |
| JavaScript | Application logic |

## 4. Project Architecture

InternTrack follows a client-server architecture.

1. The React frontend provides the user interface.
2. The frontend communicates with the backend through REST APIs.
3. The Express server handles application requests and business logic.
4. Mongoose manages database operations.
5. MongoDB stores internship application records.

**Architecture Flow:**

React Frontend → Express REST API → Mongoose → MongoDB

## 5. Project Structure
```text
InternTrack/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── constants/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## 6. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB local installation or MongoDB Atlas account
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/pallavin6094/InternTrack.git
cd InternTrack
```

### Step 2: Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Replace the MongoDB connection string with your own local or Atlas connection string.

Start the backend:

```bash
npm run dev
```

### Step 3: Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal, normally:

```text
http://localhost:5173
```

## 7. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Check backend health |
| GET | /api/applications | Get all applications |
| GET | /api/applications/stats | Get dashboard statistics |
| GET | /api/applications/:id | Get an application |
| POST | /api/applications | Create an application |
| PUT | /api/applications/:id | Update an application |
| PATCH | /api/applications/:id/status | Update application status |
| DELETE | /api/applications/:id | Delete an application |

## 8. Testing and Verification

The following checks were performed during development:

- Frontend ESLint check completed successfully.
- Frontend production build completed successfully.
- Backend health endpoint tested.
- Invalid API routes and invalid application IDs tested.
- Application creation, editing and deletion tested.
- Application data persistence verified in MongoDB.
- Search, filters and status updates tested.

## 9. Screenshots
### Dashboard
<img width="959" height="413" alt="InternTrack Dashboard" src="https://github.com/user-attachments/assets/f0920ef7-c928-4f19-83bd-29d9ce6d3621" />

### Application List
<img width="935" height="358" alt="image" src="https://github.com/user-attachments/assets/1b5684d2-b203-4870-a665-3c3f08ba780b" />


### Add Application Form
<img width="897" height="400" alt="image" src="https://github.com/user-attachments/assets/9ad43f05-e84c-4f27-afab-dfd36b06d2ea" />

## 10. Code0 Experience
The Code0 VS Code extension by Frigga was installed and configured as part of this development assessment.

The extension was used to investigate the InternTrack repository and evaluate its code-understanding and analysis capabilities. A total of 25 test cases were conducted, covering the following areas:

1.Technology stack and repository structure identification.
2.Backend API routes, controllers and CRUD operations.
3.MongoDB schema, validation, indexes and database management.
4.React components, frontend validation and API integration.
5.Error handling, authentication and security practices.
6.Responsive design and accessibility implementation.
7.Automated testing, build tools, linting and code quality.
8.Logging, monitoring and overall application architecture.

Code0 successfully explained several aspects of the repository. However, source-code verification also identified factual inaccuracies in some responses, including incorrect descriptions of pagination, validation logic, responsive styles, accessibility features and database seed operations.

During testing, OpenRouter free-model usage limits also interrupted some interactions. This was recorded as an external provider limitation.

The test cases, actual results, observations and supporting screenshots are documented in the accompanying QA assessment report.

## 11. Known Limitations
-The application is primarily designed for individual internship application tracking.
-User authentication and multi-user access are not currently implemented.
-Email notifications and automatic job application submission are not supported.
-Application data is managed through the configured MongoDB database.

## 12. Conclusion
InternTrack provides a simple and organized way to manage and monitor internship applications. It brings application details, status updates, search, filtering and deadline tracking together in one application.
This project demonstrates practical application development using the MERN stack, including React, Node.js, Express.js and MongoDB.
