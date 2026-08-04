 KaarYab Afghanistan 🇦🇫

# Opportunity Finder Platform

KaarYab Afghanistan is a web application that helps Afghan students, graduates, job seekers, and other users find useful opportunities in one place.

The platform brings different types of opportunities together, including jobs, internships, scholarships, online courses, remote work, training programs, and volunteer opportunities.

This project was developed as a final capstone project using Next.js, React, and Tailwind CSS.



# About the Project

Finding good opportunities can be difficult when information is spread across different websites, social media pages, and online communities.

KaarYab was created to make this process easier.

Instead of searching through many different sources, users can visit KaarYab and browse opportunities from one platform. They can search for an opportunity, filter the results, open its details, save opportunities for later, and submit new opportunities.

The project also includes a dashboard where opportunities can be managed.



# Problem Statement

Many young people in Afghanistan are looking for:

- Jobs
- Internships
- Scholarships
- Online courses
- Remote work
- Training programs
- Volunteer opportunities

However, information about these opportunities is often scattered across different platforms.

This makes it difficult to find relevant opportunities quickly.

KaarYab aims to provide a simple and organized platform where users can discover and manage opportunities more easily.



# Target Users

KaarYab is designed for:

- Students
- Fresh graduates
- Job seekers
- People looking for internships
- People searching for scholarships
- People interested in remote work
- People looking for online courses and training
- Organizations that want to share opportunities



# Main Features

### 1. Home Page

The home page introduces KaarYab and provides an overview of the platform.

It includes:

- Platform introduction
- Featured opportunities
- Opportunity categories
- Call-to-action buttons
- Navigation to important pages



### 2. Opportunities Page

Users can browse available opportunities using a responsive card-based layout.

Each opportunity can display:

- Title
- Organization
- Category
- Location
- Opportunity type
- Deadline
- Description
- Requirements
- Tags
- Apply link


### 3. Search and Filtering

Users can find opportunities more easily using search and filters.

The application supports:

- Search by title
- Filter by category
- Filter by location
- Filter by opportunity type

This helps users find opportunities that are more relevant to them.



### 4. Opportunity Details
Each opportunity has its own details page using a dynamic route.
Example:
```text
/opportunities/1

### 5. Save Opportunities
Users can save opportunities that they are interested in.
Saved opportunities are managed using React Context and LocalStorage.
This allows saved opportunities to remain available even after refreshing the page.


6. Add Opportunity
Users can submit a new opportunity through a dedicated form.
The form includes:
Title
Organization
Category
Location
Type
Deadline
Description
Requirements
Apply link
The submitted opportunity can then appear in the opportunities list.


7. Form Validation
The opportunity form uses:
React Hook Form
Zod
@hookform/resolvers
The form checks user input before submission.
For example:
Required fields cannot be empty
Text fields have minimum length requirements
The application link must be a valid URL
Validation messages are displayed when the user enters incorrect information.

8. CRUD Operations
KaarYab includes basic opportunity management functionality:
Create an opportunity
Read and display opportunities
Edit an opportunity
Delete an opportunity
This allows submitted opportunities to be managed from the application.

9. Dashboard
The dashboard provides an overview of the opportunities in the platform.
It includes information such as:
Total opportunities
Jobs
Scholarships
Internships
Remote opportunities
Recent opportunities
Opportunity management
The dashboard also provides tools for editing and deleting opportunities.

10. Saved Opportunities Page
Users can visit the Saved Opportunities page to view opportunities they previously saved.
If there are no saved opportunities, the application displays an appropriate empty state.


11. Dark Mode
KaarYab supports both:
Light mode
Dark mode
The interface has been designed to remain readable and usable in both themes.


12. Responsive Design
The application is responsive and designed for different screen sizes:
Mobile
Tablet
Desktop
The layout adjusts depending on the size of the user's screen.


13. Loading States
Loading interfaces are included for important application sections.
This prevents users from seeing an empty screen while content is loading.


14. Error States
The application includes error pages for important sections.
When something goes wrong, users receive a clear message and can try loading the page again.


15. Empty States
The application provides clear messages when there are no opportunities or when a search does not return any results.

Pages
The project includes the following main pages:
| Page                | Purpose                                         |
| ------------------- | ----------------------------------------------- |
| Home                | Introduces KaarYab and highlights opportunities |
| Opportunities       | Browse, search, and filter opportunities        |
| Opportunity Details | View complete information about an opportunity  |
| Add Opportunity     | Submit a new opportunity                        |
| Saved               | View saved opportunities                        |
| Dashboard           | Manage opportunities and view statistics        |
| About               | Information about KaarYab                       |
| Contact             | Send feedback or suggestions                    |



The project includes the following main pages:
## Technologies Used
The main technologies used in this project are:
Next.js – Application framework
React – User interface
Tailwind CSS – Styling and responsive design
JavaScript – Main programming language
React Hook Form – Form management
Zod – Form validation
Context API – State management
LocalStorage – Client-side data persistence
Lucide React – Icons
Git – Version control
GitHub – Source code management
Vercel – Deployment


Project Structure
The project follows a component-based structure.


KaarYab/
│
├── app/
│   ├── page.jsx
│   ├── layout.jsx
│   │
│   ├── opportunities/
│   │   ├── page.jsx
│   │   ├── loading.jsx
│   │   ├── error.jsx
│   │   └── [id]/
│   │       └── page.jsx
│   │
│   ├── saved/
│   │   └── page.jsx
│   │
│   ├── dashboard/
│   │   ├── page.jsx
│   │   ├── loading.jsx
│   │   └── error.jsx
│   │
│   ├── add-opportunity/
│   │   └── page.jsx
│   │
│   ├── about/
│   │   └── page.jsx
│   │
│   └── contact/
│       └── page.jsx
│
├── components/
│   ├── opportunity/
│   ├── forms/
│   └── shared/
│
├── context/
│   ├── SavedContext.jsx
│   └── OpportunityContext.jsx
│
├── data/
│   └── opportunities.js
│
├── lib/
│   ├── opportunitySchema.js
│   └── utils.js
│
├── public/
│
├── package.json
└── README.md

## Screenshots

### Home Page
![Home Page](./public/screenshots/1.png)
![Home Page](./public/screenshots/2.png)

### Opportunities Page
![Opportunities Page](./public/screenshots/3.png)

### Opportunity Details
![Opportunity Details](./public/screenshots/4.png)

### Add Opportunity
![Add Opportunity](./public/screenshots/5.png)

### Saved Opportunities
![Saved Opportunities](./public/screenshots/6.png)

### Dashboard
![Dashboard](./public/screenshots/7.png)

### About Page
![About Page](./public/screenshots/8.png)

### Contact Page
![Contact Page](./public/screenshots/09.png)


How to Run the Project Locally:
1. Clone the repository
git clone YOUR_GITHUB_REPOSITORY_URL

2. Open the project folder
cd KaarYab

3. Install dependencies
npm install

4. Start the development server
npm run dev

5. Open the application
Open the following address in your browser:
http://localhost:3000


Sample Data
The project currently uses sample/demo opportunity data for educational purposes.
The sample data includes different types of opportunities such as:
Jobs
Internships
Scholarships
Remote work
Online courses
Training
Volunteer opportunities
If real opportunity information is added in the future, the information should be checked carefully and users should be encouraged to verify details from the original organization before applying.


Live Demo
The deployed application will be available here:
(https://kaaryab-app.vercel.app/)

GitHub Repository
The source code is available here:
GitHub:
(https://github.com/marziaafzali/Kaaryab-app.git)


Challenges During Development
During development, some of the main challenges included:
Managing opportunity data across different pages
Implementing dynamic opportunity routes
Connecting saved opportunities with LocalStorage
Managing application state with Context API
Making CRUD operations work correctly
Handling client and server components in Next.js
Implementing form validation
Making the application responsive
Supporting both light and dark themes
Solving these problems helped improve my understanding of React, Next.js, state management, and modern frontend development.


What I Learned
Through this project, I practiced and improved my knowledge of:
Next.js App Router
Dynamic routes
React components
React state management
Context API
LocalStorage
React Hook Form
Zod validation
CRUD operations
Responsive design
Tailwind CSS
Error and loading states
Git and GitHub
Application deployment


Future Improvements
There are several features that could be added in future versions of KaarYab.
Some possible improvements are:
User authentication
Admin dashboard
Admin approval before publishing opportunities
Multi-language support for English, Dari, and Pashto
Real opportunity APIs
Email notifications
Deadline reminders
Better recommendation and search system
Organization accounts
CV builder
More advanced analytics
These features are outside the main scope of the current capstone version but could make KaarYab more useful as a real-world platform.


Important Notice
KaarYab Afghanistan is an educational capstone project.
Some opportunity information used in the project is demo data and should not be considered an official job, scholarship, internship, or course announcement.
Users should always verify opportunity information through the official organization or application website before submitting personal information or applying.
