# Student Task Manager System
Our Target - Student Task Manager System (Full Stack App)
Frontend → Backend → Auth → Dashboard → Deployment
We Are Going to Develop It Day By Day Learning

## Day 1 – Understanding Websites, GitHub, and Browser Inspect

### 1. Understanding Websites

A website is a structured collection of interlinked web pages, mainly built using HTML, CSS, and JavaScript, and hosted on web servers.

#### What Happens When You Visit a Website?

When you enter a website URL in your browser, the following steps take place:

1. **Entering the URL** – You type a website address into the browser.
2. **Finding the Server (DNS)** – DNS (Domain Name System) converts the domain name into an IP address.
3. **Sending a Request** – The browser sends an HTTP/HTTPS request to the server.
4. **Server Processing** – The server processes the request and sends back the required data.
5. **Rendering the Page** – The browser displays the website using HTML, CSS, and JavaScript.

#### Main Technologies Used in Websites

| Technology | Purpose |
|---|---|
| HTML | Defines the structure and content of a website. |
| CSS | Controls visuals, colors, layouts, fonts, and styling. |
| JavaScript | Adds interactive features such as pop-ups, forms, and live updates. |

### 2. Components of a Website

The main components of a website include:

- **Web Host:** A service that stores website files and makes them accessible on the internet.
- **Address:** The URL or domain name used to access the website.
- **Homepage:** The main page of a website.
- **Design:** The visual appearance and layout of the website.
- **Content:** Text, images, videos, and other information.
- **Navigation Structure:** Links and menus that help users move between pages.

### 3. Types of Websites

#### Static Websites

- Built mainly using HTML, CSS, and JavaScript.
- Content generally remains the same for every visitor.
- Usually do not require server-side processing or a database.
- Fast loading and relatively simple to develop.

#### Dynamic Websites

- Web pages can be generated at runtime.
- Use server-side technologies such as PHP and Node.js.
- Content can change based on user requests and interactions.
- Can connect to databases to store and retrieve information.
- Useful for websites with login systems, dashboards, and real-time updates.

### 4. Understanding Domains

A **domain name** is a unique, human-readable address used to access a website on the internet.

Example: `www.example.com`

A domain consists of different parts:

- **Subdomain:** `www`
- **Domain Name:** `example`
- **Domain Extension (TLD):** `.com`

Behind the scenes, the **Domain Name System (DNS)** translates domain names into IP addresses so that browsers can locate the correct servers.

### 5. Understanding Git and GitHub

GitHub helps developers save code, track changes, collaborate with others, and showcase their projects.

#### Difference Between Git and GitHub

| Git | GitHub |
|---|---|
| A version control tool. | An online platform for hosting Git repositories. |
| Tracks changes in code. | Stores and shares repositories online. |
| Works locally on your computer. | Helps developers collaborate remotely. |

### 6. Basic Terminal Commands

These commands help you navigate and manage files and folders using the terminal.

| Command | Description |
|---|---|
| `pwd` | Displays the current folder location. |
| `ls` | Lists files and folders in the current directory. |
| `ls -a` | Displays all files, including hidden files. |
| `cd folder_name` | Moves into a specific folder. |
| `cd ..` | Moves one folder back (parent directory). |
| `cd ~` | Moves to the home directory. |
| `mkdir folder_name` | Creates a new folder. |

### 7. Basic Git Configuration

Before using Git, configure your username and email address.

```bash
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

### 8. Basic Git Commands

| Command | Description |
|---|---|
| `git init` | Initializes a new Git repository. |
| `git status` | Shows the current status of your repository. |
| `git add .` | Stages all changes for the next commit. |
| `git commit -m "message"` | Saves staged changes as a commit. |
| `git push` | Uploads local commits to a remote repository. |
| `git pull` | Fetches and integrates changes from a remote repository. |

---

## Day 1 – Learning Summary

Today, I learned about:

- How websites work and how browsers load web pages.
- The roles of HTML, CSS, and JavaScript.
- Website components and types of websites.
- Domains, DNS, and IP addresses.
- The difference between Git and GitHub.
- Basic terminal commands for navigating directories.
- Git configuration and commonly used Git commands.

**Goal:** Build a strong foundation in web development, terminal usage, and GitHub before starting the Student Task Manager System project. 

## Day 2 – Login & Registration Page UI Development

Today, I worked on creating the Login and Registration page for my Student Task Manager System project using HTML and CSS.

### 1. Login Page

Created a simple and responsive login page where users can enter their login details.

**Features:**
- Created a centered login form.
- Added Email and Password input fields.
- Added a Login button.
- Added a link to navigate to the Registration page.
- Used CSS Flexbox for proper alignment and centering.
- Worked on spacing and made the layout responsive for mobile screens.

### 2. Registration Page

Created a registration page where new users can enter their details to register.

**Features:**
- Added Full Name input field.
- Added Email input field.
- Added Password input field.
- Added Confirm Password input field.
- Added a link to navigate back to the Login page.
- Added placeholder areas for displaying error messages.
- Maintained the same design and styling as the Login page.

### 3. Concepts Practiced

- HTML Forms and different input types.
- Using labels for input fields.
- CSS Flexbox for alignment and centering.
- Margin and padding for proper spacing.
- Creating responsive layouts using CSS.
- Connecting multiple HTML pages using anchor tags.
- Writing clean and structured HTML and CSS.

### 4. What I Learned Today

Today, I got more practice with HTML forms and CSS Flexbox. I learned how to create login and registration forms, align elements properly, and connect two HTML pages using navigation links.

I also understood how to maintain a consistent design across multiple pages and make the layout work on mobile screens.

**Day 2 Completed:** Successfully worked on the basic UI of Login and Registration pages for the Student Task Manager System.

## Day 3

### Task Title:
Frontend Navigation and View Switching

### What I Did:
Today, I implemented navigation between the Login and Registration sections of my project. Both sections are placed in the same HTML file, and JavaScript is used to switch between them without reloading the page.

### What I Added:
- Added Login and Registration sections.
- Added navigation links to switch between both sections.
- Used CSS to hide the Registration section initially.
- Used JavaScript to show and hide sections.
- Added click event listeners to handle navigation.

### My Approach:
First, I created both Login and Registration sections in HTML. I used CSS to hide the Registration section initially, so only the Login section appears when the website loads.

Then, I selected the required sections and navigation links using `document.getElementById()`.

After that, I used `addEventListener()` to handle click events. When the Registration link is clicked, the Login section gets hidden and the Registration section becomes visible. Similarly, clicking the Login link switches back to the Login section.

I also used `event.preventDefault()` to prevent the browser from navigating to another page when clicking the links.

### What I Learned:
- DOM manipulation using `document.getElementById()`.
- Event handling using `addEventListener()`.
- How `event.preventDefault()` works.
- How to show and hide elements using `style.display`.
- How to switch between different views using JavaScript.
- How to prevent a full page reload during navigation.
- How CSS and JavaScript work together to control UI visibility.

### Outcome:
Successfully implemented navigation between Login and Registration sections without a full page reload. The navigation works smoothly, and both sections maintain a consistent UI design.

# Day 4

### Task Title:
Client-Side Form Validation

### Concepts Revised:
- JavaScript validation logic
- Regular expressions (basic email validation)
- Event handling
- Conditional statements (`if/else`)
- DOM manipulation
- Error handling patterns

### What I Did:
- Added client-side validation to both login and registration forms.
- Implemented email format validation using a regular expression.
- Added password validation to ensure a minimum length of 6 characters.
- Added confirm password validation to check whether both passwords match.
- Added name validation to ensure the name field is not empty.
- Displayed inline error messages below the respective input fields.
- Used `event.preventDefault()` to prevent form submission when validation fails.
- Used separate submit event listeners for login and registration forms.

### My Approach:
I first selected the required form elements and error message elements using JavaScript DOM methods.

I kept login and registration validation separate because both forms have different validation requirements.

I used a regular expression to validate email formats and conditional statements to check password length, empty fields, and password matching.

I also used a boolean variable (`isValid`) to keep track of the validation status. Before checking the inputs, I cleared the previous error messages so that old errors would not remain visible.

### What I Learned:
- How to validate form inputs using JavaScript.
- How to use regular expressions for basic email validation.
- How to check password length and compare password values.
- How to display error messages dynamically using `textContent`.
- How to use `isValid` to manage multiple validation conditions.
- Why `event.preventDefault()` is important in form validation.
- How to handle different forms using separate event listeners.

### Outcome:
Successfully implemented client-side validation for both login and registration forms with inline error messages and basic input validation.

# Student Task Manager System

## Day 5 – Dashboard UI Layout

Today, I worked on designing the Dashboard UI for my Student Task Manager System using HTML and CSS.

The main goal was to create a clean dashboard layout with sidebar navigation and a main content area.

### 1. Task Description

Created a static dashboard interface to provide a basic structure for the Student Task Manager System.

### 2. Features Implemented

- Created a sidebar navigation.
- Added Dashboard, Tasks, and Logout navigation items.
- Created a welcome section in the main content area.
- Added placeholder statistics cards.
- Used CSS Grid and Flexbox to structure and align the layout.
- Maintained proper spacing and alignment between different sections.
- Organized the layout to make the code easy to understand and maintain.

### 3. Concepts Practiced

- CSS Grid for creating the dashboard layout.
- CSS Flexbox for alignment and positioning.
- Layout design patterns.
- Margin and padding for proper spacing.
- Component structuring.
- Visual hierarchy and content organization.

### 4. What I Learned Today

Today, I learned how to structure a dashboard layout using CSS Grid and Flexbox.

I understood how to divide a webpage into different sections, such as a sidebar and main content area. I also practiced arranging multiple statistics cards and maintaining proper spacing between elements.

I got a better understanding of how dashboards are structured and how to organize HTML and CSS code for better readability.

**Day 5 Completed:** Successfully created a static Dashboard UI with sidebar navigation, a welcome section, and placeholder statistics cards.


## Day 6 – Task List Interface

### Task Overview
Developed the Task List interface for the Student Task Manager System. The main focus was to create a clean and structured layout for displaying tasks.

### What I Did
- Created a Task section in the dashboard.
- Added a Task List heading.
- Created task cards to display task information.
- Added a title and description to each task card.
- Added a status dropdown with Pending and Completed options.
- Added an "Add Task" button.
- Used Flexbox to arrange task card content properly.
- Maintained consistent spacing, colors, and styling.

### My Approach
First, I created the basic structure of the Task section using HTML. Then I divided the task card into separate containers to display the task details and status.

I used Flexbox to align the content and CSS properties like padding, gap, and border-radius to make the cards clean and readable.

I also added different styles for Pending and Completed statuses to make them visually distinguishable.

### What I Learned
- How to structure UI components using HTML.
- How to create reusable card layouts.
- How to use Flexbox for alignment and spacing.
- How to style dropdown elements.
- How to maintain consistency across UI components.

---

## Day 7 – Task Creation Modal

### Task Overview
Implemented a modal interface for adding new tasks. The main focus was to understand modal design patterns, overlay behavior, and event handling.

### What I Did
- Created a modal for adding new tasks.
- Added an overlay behind the modal.
- Added Title and Description input fields.
- Added Save and Cancel buttons.
- Used CSS positioning to center the modal on the screen.
- Used z-index to manage the layering of the overlay and modal.
- Styled the modal with proper spacing, colors, and borders.
- Worked on opening and closing the modal using JavaScript events.

### My Approach
First, I created the modal structure using HTML with a heading, form fields, and buttons.

Then I designed the modal using CSS Flexbox to arrange the elements vertically and maintain proper spacing.

For the overlay, I used `position: fixed` and `inset: 0` so that it covers the entire screen.

I used `z-index` to keep the overlay behind the modal. I also used JavaScript event handling to control the modal visibility through the Add Task and Cancel buttons.

### What I Learned
- How modal components work.
- How to create a full-screen overlay.
- How to use `position: fixed` and `z-index`.
- How to center elements using Flexbox.
- How to handle button click events using JavaScript.
- How to organize and style form elements inside a modal.

---

## Overall Learning

Through Day 6 and Day 7, I learned how to structure task cards and create a modal interface.

I also improved my understanding of Flexbox, CSS positioning, overlay behavior, and JavaScript event handling.

These tasks helped me build the UI components required for the Student Task Manager System and understand how different parts of a dashboard work together.


# Day 8 – Dynamic Task Management (React)

## Task Overview

**Task Title:** Dynamic Task Management (Frontend State)

**Objective:** Enable dynamic task creation, rendering, deletion, and status updates using frontend state.

For this task, I implemented dynamic task management using **React** instead of directly manipulating the DOM with JavaScript.

My main goal was to understand how React manages data through state and automatically updates the UI whenever the data changes.

## Concepts Covered

- Arrays and objects
- React components
- React state using useState
- Dynamic list rendering
- Event handling
- Props and component communication
- State management
- Immutable state updates
- Conditional rendering
- Efficient UI updates

## Features Implemented

### 1. Dynamic Task Creation

- Created an Add Task button.
- Implemented a separate TaskModal component for creating tasks.
- Added input fields for task title and description.
- Used React state to store newly created tasks.
- Dynamically added new tasks to the task list without reloading the page.

### 2. Dynamic Task Rendering

- Stored tasks as an array of objects.
- Used React's list rendering to display tasks dynamically.
- Displayed task title, description, and status.
- Used unique task IDs to identify individual tasks.

### 3. Delete Task Functionality

- Added a Delete button to each task card.
- Used the task ID to identify the selected task.
- Implemented task deletion using the filter method.
- Updated the task list through React state.
- Removed the selected task from the UI without refreshing the page.

### 4. Task Status Management

- Added a dropdown to manage task status.
- Implemented Pending and Completed options.
- Updated the completion status of individual tasks.
- Ensured that changing one task's status does not affect other tasks.

### 5. Modal Functionality

- Created a separate TaskModal component.
- Opened the modal using the Add Task button.
- Implemented Save and Cancel functionality.
- Used props to communicate between the Task and TaskModal components.
- Kept task creation logic separate from task rendering logic.

## My Approach

I approached this task by breaking the functionality into smaller parts and managing everything through React state.

### Step 1: Managing Task Data

I created an array of task objects and stored it in React state using the useState hook.

Each task contains its own ID, title, description, and completion status.

### Step 2: Component-Based Structure

I separated the task creation modal into its own component.

The Task component manages the task list and its functionality, while the TaskModal component handles the task creation form.

This helped me maintain a cleaner and more organized component structure.

### Step 3: Adding Tasks

I created a function to receive a new task from the modal and add it to the existing task list.

I used the spread operator to preserve existing tasks while adding the new task.

### Step 4: Rendering Tasks

I used React's dynamic list rendering to display all tasks stored in state.

Whenever the task list changes, React automatically updates the UI.

### Step 5: Deleting Tasks

I implemented a delete function that receives the selected task's ID.

I used the filter method to create a new array excluding the selected task and updated the state with the new array.

### Step 6: Updating Task Status

I implemented a status change function to update the selected task's completion status.

I used the map method to find the task by its ID and update only that task while keeping the remaining tasks unchanged.

### Step 7: Updating the UI

I used React state to manage all task operations.

Instead of manually manipulating DOM elements, I updated the state and allowed React to handle the UI changes.

## What I Learned

### React State Management

I learned how to use the useState hook to store and manage dynamic data inside a React component.

### Immutable State Updates

I understood the importance of not directly modifying state.

I learned how to use array methods such as map and filter along with the spread operator to create updated arrays and objects.

### Props and Component Communication

I learned how to pass data and functions between components using props.

I also understood how a child component can communicate with its parent through callback functions.

### Dynamic Rendering

I learned how React renders arrays of objects dynamically and how unique keys help React identify individual list items.

### Event Handling

I learned how to handle button clicks and dropdown changes using React event handlers.

I also understood the difference between calling a function immediately and passing a function to an event handler.

### Conditional Rendering

I learned how to show and hide the task creation modal using conditional rendering.

### React and DOM Updates

I understood that React automatically updates the UI when state changes.

This helped me understand why direct DOM manipulation is generally unnecessary when working with React.

## Final Outcome

I successfully implemented a dynamic task management system using React.

The application supports:

- Creating tasks dynamically.
- Displaying tasks from React state.
- Deleting individual tasks.
- Updating task completion status.
- Opening and closing a task creation modal.
- Updating the UI without page reload.

## Key Takeaway

This task helped me understand how React state, props, event handling, and dynamic rendering work together to build interactive applications.

I learned that instead of manually changing the DOM, I can update the state and let React manage the UI efficiently.

# Day 9 & Day 10 – Data Persistence and Frontend Flow Integration

## Project Overview

During Day 9 and Day 10, I continued developing my Task Management application using React.

The main objectives were to make task data persistent using browser storage and integrate all frontend components into a complete application flow.

I implemented LocalStorage to save task data and connected the Login, Registration, Dashboard, and Task Management components to create a smooth user experience.

## Day 9 – Data Persistence using LocalStorage

### Task Objective

Persist task data in browser storage so that tasks remain available even after refreshing or reopening the application.

### Concepts Covered

- localStorage API
- JSON serialization and parsing
- React state management
- useEffect hook
- Data persistence
- State synchronization

### Features Implemented

#### 1. Save Tasks in LocalStorage

- Stored task data in the browser's LocalStorage.
- Used a unique storage key to save the task list.
- Converted the task array into a string before storing it.
- Automatically saved tasks whenever the task state changed.

#### 2. Load Tasks on Page Refresh

- Retrieved previously saved tasks from LocalStorage.
- Loaded saved tasks into React state when the Task component initialized.
- Displayed the existing task list instead of resetting to the initial task.
- Used the initial task data only when no saved data was available.

#### 3. Maintain Data Consistency

- Ensured that newly created tasks were saved.
- Ensured that deleted tasks were removed from saved data.
- Ensured that task status changes were persisted.
- Kept React state and LocalStorage synchronized.

### My Approach

I used React's useState hook to manage the task list and useEffect to synchronize the task state with LocalStorage.

I used JSON serialization to convert the task array into a string for storage and JSON parsing to retrieve it as a JavaScript array.

Whenever the task state changed, the updated data was automatically saved in LocalStorage.

This allowed the application to preserve task data without requiring a backend database.

### What I Learned

- How LocalStorage works in the browser.
- How to save and retrieve data using the LocalStorage API.
- How JSON.stringify and JSON.parse work.
- How to use useEffect to perform side effects.
- How to initialize React state using previously saved data.
- How to maintain consistency between React state and browser storage.

## Day 10 – Frontend Flow Integration

### Task Objective

Integrate all frontend components into a single application flow and ensure that the application works smoothly from login to logout.

### Concepts Covered

- Application flow design
- State transitions
- Navigation logic
- React component integration
- Props and callback functions
- Conditional rendering
- Form validation
- UI-level authentication flow

### Features Implemented

#### 1. Login and Dashboard Navigation

- Connected the Login component with the Dashboard.
- Implemented navigation after successful form validation.
- Used React state to control which component is displayed.
- Prevented unnecessary page reloads during navigation.

#### 2. React Form Validation

- Replaced the previous Vanilla JavaScript validation with React-based validation.
- Used React state to manage input values and error messages.
- Implemented email and password validation.
- Used event handlers to validate form submissions.
- Displayed validation errors dynamically.

#### 3. Dashboard Navigation

- Integrated Dashboard navigation with the Task Management component.
- Connected the Dashboard and Task sections.
- Implemented navigation between different dashboard sections.
- Used state-based navigation to display the selected section.

#### 4. Task Creation and Persistence

- Integrated task creation into the complete application flow.
- Connected the TaskModal component with the Task component.
- Ensured that adding, deleting, and updating tasks worked correctly.
- Verified that task data remained saved after refreshing the page.

#### 5. Logout Functionality

- Implemented UI-level logout functionality.
- Returned the user to the Login screen after logout.
- Reset the application navigation state when logging out.
- Preserved task data in LocalStorage after logout.

#### 6. Smooth User Experience

- Integrated all components into a connected application.
- Ensured that navigation worked without page reloads.
- Maintained consistent task data throughout the application.
- Verified that existing functionality continued to work after integration.

### My Approach

I started by reviewing the components I had already created, including Login, Registration, Dashboard, Task, TaskModal, and Stats.

I used React state to manage the application flow and determine which component should be displayed.

I connected the Login component to the Dashboard using callback functions passed through props.

I also replaced the previous Vanilla JavaScript form validation with React state-based validation.

Finally, I integrated the task management functionality with LocalStorage and tested the complete application flow, including login, task operations, page refresh, and logout.

### What I Learned

- How to integrate multiple React components into one application.
- How to manage navigation using React state.
- How to use props and callback functions for component communication.
- How to implement form validation using React.
- How to control application flow using conditional rendering.
- How to combine LocalStorage with React state.
- How to preserve data during navigation and logout.
- How to test an application from beginning to end.

## Final Outcome

Successfully completed Day 9 and Day 10 by implementing data persistence and integrating the frontend components into a complete React Task Management application.

The application now supports:

- Login and Registration navigation.
- React-based form validation.
- Dashboard navigation.
- Dynamic task creation.
- Task deletion and status updates.
- Persistent task data using LocalStorage.
- Loading saved tasks after page refresh.
- UI-level logout functionality.
- Complete frontend flow without unnecessary page reloads.

## Key Takeaway

Day 9 helped me understand how to persist application data using LocalStorage and synchronize it with React state.

Day 10 helped me understand how to integrate individual React components into a complete application using state management, props, callback functions, and navigation logic.

Together, these tasks helped me move from building individual React components to developing a complete and interactive frontend application.

# Day 11 & Day 12 – Backend Setup and Express Routing

## Day 11: Node.js Project Setup and Basic Server

### Overview
Started the backend development phase by setting up a separate Node.js environment for the Student Task Manager project. Created a basic server using Express.js and tested its functionality.

### What I Implemented
- Created a separate backend folder to maintain frontend and backend independently.
- Initialized the Node.js project using npm.
- Installed Express.js as a backend framework.
- Created a basic server using Express.
- Configured the server to run on port 5000.
- Created a basic GET route to check server functionality.
- Tested the server using a browser and Postman.

### Approach
Started by understanding how Node.js allows JavaScript to run outside the browser. Initialized the backend project and installed Express to simplify server creation and request handling.

Created a basic Express application and configured it to listen for incoming requests on port 5000. Tested the server to ensure it was running correctly.

### Concepts Learned
- Node.js runtime environment
- npm and project initialization
- package.json and dependencies
- CommonJS module system
- Express.js framework
- Basic server creation
- HTTP request and response cycle
- Introduction to Postman

---

## Day 12: Express Routing (Basic APIs)

### Overview
Focused on Express routing and creating basic API endpoints. Implemented GET routes to return a welcome message and a list of dummy tasks in JSON format.

### What I Implemented
- Created a GET `/` endpoint to return a welcome message.
- Created a GET `/tasks` endpoint to return a dummy task list.
- Stored sample tasks using an array of objects.
- Used JSON responses to send structured data from the server.
- Added Express JSON middleware to handle incoming JSON request bodies.
- Tested API endpoints using Postman.

### Approach
Used Express routing to handle different HTTP requests based on their methods and URLs.

Created a dummy task array containing task IDs, titles, descriptions, and completion status. Used the GET `/tasks` endpoint to retrieve and return the task list.

Used appropriate HTTP status codes and structured JSON responses to make API communication consistent.

Also explored middleware and understood how Express processes incoming requests.

### Concepts Learned
- Express routing
- HTTP methods (GET and POST)
- API endpoints
- Request and response objects
- JSON responses
- Express middleware
- express.json()
- HTTP status codes
- Postman API testing
- Working with arrays and objects in backend development

---

## Key Takeaways

Through these two days, I started understanding how backend development works and how a server communicates with clients through HTTP requests and responses.

I also learned how to create basic APIs using Express and test them independently using Postman before connecting them to the React frontend.

**Next Step:** Implement CRUD operations for task management and understand how to create, retrieve, update, and delete tasks through backend APIs.

# Backend Development – Days 13 to 15

## Project: Student Task Manager System

During Days 13–15, I started developing the backend structure of the Student Task Manager System using Node.js, Express.js, MongoDB, and Mongoose.

The main focus was to organize the backend properly, connect it to a database, and define how task data should be stored.

---

# Day 13 – Project Structure and Middleware

## 1. Overview

The main objective of Day 13 was to improve the organization of the backend code by separating routes and controllers.

Instead of writing all the API logic inside a single `server.js` file, I divided the application into different folders based on their responsibilities.

## 2. Concepts Learned

### Express.js

Express.js is a web framework for Node.js that makes it easier to create servers, APIs, handle HTTP requests, and send responses.

It provides methods such as GET, POST, PUT, and DELETE for defining API endpoints.

### Middleware

Middleware is a function that executes during the request-response cycle.

It can:
- Execute code when a request arrives.
- Read or modify request and response objects.
- Perform authentication or validation.
- Pass control to the next middleware using `next()`.

Middleware helps us process requests before they reach the route handler.

### Express.json()

`express.json()` is built-in Express middleware used to parse incoming JSON request bodies.

When a client sends JSON data to the backend, this middleware converts it into a JavaScript object that can be accessed through `req.body`.

For example, when a user sends task information, the backend can access the submitted title and description using `req.body.title` and `req.body.description`.

### MVC Pattern

MVC stands for Model-View-Controller. It is an architectural pattern used to organize application code into separate responsibilities.

- **Model:** Handles data structure and database-related operations.
- **View:** Represents the user interface.
- **Controller:** Handles application logic and processes requests.

In this project:
- React frontend represents the View.
- Express controllers handle backend logic.
- Mongoose models define and interact with database data.

Routes are responsible for defining API endpoints and connecting them to the appropriate controllers.

## 3. Implementation Approach

I started by creating separate folders for routes and controllers.

Project structure:

```text
backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── routes/
│   └── taskRoutes.js
│
├── server.js
├── package.json
└── package-lock.json
```

### Routes

The routes folder contains files responsible for defining API endpoints.

I used `express.Router()` to create a separate router for task-related APIs.

Instead of defining every endpoint directly inside `server.js`, I defined task routes in `taskRoutes.js`.

### Controllers

The controllers folder contains the logic that executes when an API endpoint receives a request.

For example, the `getTasks` controller handles the logic for returning the task list.

This keeps route definitions separate from application logic.

### Server Configuration

In `server.js`, I:
- Created the Express application.
- Registered `express.json()` middleware.
- Imported the task routes.
- Connected the task router using `app.use()`.
- Defined the root API endpoint.
- Started the server.

The task router was mounted at `/tasks`, allowing task-related endpoints to be managed separately.

## 4. Why Separate Routes and Controllers?

Separating routes and controllers follows the principle of separation of concerns.

Each file has a specific responsibility.

- Routes define where requests should go.
- Controllers define what should happen when requests arrive.
- The server file handles application setup and configuration.

This makes the project easier to understand, maintain, debug, and expand.

## 5. Key Takeaways

- Understood the basic MVC pattern.
- Learned what middleware is and why it is used.
- Understood how `express.json()` parses incoming JSON data.
- Learned to use `express.Router()` for modular routing.
- Separated route definitions from controller logic.
- Improved backend project organization.

---

# Day 14 – MongoDB Setup and Connection

## 1. Overview

The objective of Day 14 was to connect the Express backend to a real database.

Previously, task data was stored in a JavaScript array. This was temporary storage, meaning the data could be lost when the server restarted.

To solve this, I introduced MongoDB as the database for storing application data.

## 2. Concepts Learned

### MongoDB

MongoDB is a NoSQL database that stores information in flexible, JSON-like documents.

Unlike relational databases that organize data into tables and rows, MongoDB organizes data into collections and documents.

Important MongoDB terms:

- **Database:** Contains collections.
- **Collection:** Contains related documents.
- **Document:** An individual record stored in a collection.

For example, the Student Task Manager can have a `tasks` collection containing individual task documents.

### Mongoose

Mongoose is an Object Data Modeling (ODM) library for Node.js that helps applications interact with MongoDB.

It provides:
- Database connection functionality.
- Schema definitions.
- Models for database operations.
- Validation and data handling.

MongoDB is responsible for storing the data, while Mongoose provides a structured way to work with that data from Node.js.

### Database Connection Handling

A database connection allows the backend application to communicate with MongoDB.

Connection handling is important because the application needs to know whether the database connection succeeded or failed.

I used asynchronous JavaScript with `async`, `await`, and `try...catch` to handle the connection process.

### Environment Variables

Environment variables store configuration values outside the main source code.

I used the `dotenv` package to load variables from a `.env` file.

For example:
- `MONGO_URI` stores the MongoDB connection string.
- `PORT` stores the server port.

Sensitive configuration information should not be committed to GitHub.

## 3. Implementation Approach

### Step 1: Set Up MongoDB

I used MongoDB Atlas to create a cloud-hosted database.

The setup involved:
- Creating a MongoDB Atlas account.
- Creating a database deployment.
- Creating a database user.
- Configuring network access.
- Getting the MongoDB connection string.

### Step 2: Install Dependencies

I installed the required packages in the backend project:

- `mongoose` – To connect and interact with MongoDB.
- `dotenv` – To manage environment variables.

### Step 3: Create a Database Connection File

I created a `config` folder and added `db.js`.

The purpose of this file is to keep database connection logic separate from the main server configuration.

Inside this file, I:
- Imported Mongoose.
- Created an asynchronous connection function.
- Used `mongoose.connect()` with the MongoDB connection string.
- Used `try...catch` to handle connection success and failure.
- Logged the connection result.
- Used `process.exit(1)` to stop the application if the initial connection failed.

### Step 4: Configure Environment Variables

I created a `.env` file inside the backend folder and stored the MongoDB connection string and server port.

I also added `.env` to `.gitignore` to prevent sensitive credentials from being uploaded to GitHub.

### Step 5: Connect the Database Before Starting the Server

I imported the database connection function into `server.js`.

I created an asynchronous `startServer()` function that first connects to MongoDB and then starts the Express server using `app.listen()`.

This ensures that the initial database connection succeeds before the application starts accepting API requests.

## 4. Request and Startup Flow

The backend startup process follows this order:

1. The application starts.
2. Environment variables are loaded using `dotenv.config()`.
3. The Express application is initialized.
4. Middleware and routes are registered.
5. The database connection function is called.
6. Mongoose attempts to connect to MongoDB.
7. After a successful connection, the Express server starts listening on the configured port.

If the initial database connection fails, the application logs the error and exits.

## 5. Key Takeaways

- Understood the basics of NoSQL databases.
- Learned the difference between MongoDB and Mongoose.
- Created a MongoDB Atlas database.
- Installed and configured Mongoose.
- Created a separate database connection file.
- Learned how to use environment variables with dotenv.
- Understood asynchronous database connection handling.
- Learned why the database should connect before the server starts.

---

# Day 15 – Create Task Model

## 1. Overview

The objective of Day 15 was to define the structure of task data using a Mongoose schema and model.

Before saving tasks in MongoDB, I needed to decide what information each task should contain and what rules that information should follow.

This process is known as data modeling.

## 2. Concepts Learned

### Data Modeling

Data modeling is the process of planning how application data should be structured, stored, and related.

It involves deciding:
- What fields are required.
- What data types each field should use.
- Which fields are mandatory.
- What validation rules should apply.
- What default values should be assigned.
- How different data entities relate to each other.

For the Student Task Manager, I designed a task structure containing a title, description, status, and creation date.

### Mongoose Schema

A Mongoose schema defines the structure of documents stored in a MongoDB collection.

It specifies:
- Field names.
- Data types.
- Required fields.
- Validation rules.
- Default values.

The schema acts as a blueprint for task documents.

### Mongoose Model

A Mongoose model is created using a schema.

It provides methods to interact with the MongoDB collection, including creating, reading, updating, and deleting documents.

For example, the `Task` model will be used later to perform database operations on tasks.

### Document

A document is an individual record stored inside a MongoDB collection.

For example, one task created by a user is stored as a document inside the `tasks` collection.

## 3. Implementation Approach

I created a `models` folder inside the backend project and added a `Task.js` file.

The Task model contains the following fields:

| Field | Data Type | Purpose |
|---|---|---|
| title | String | Stores the task title |
| description | String | Stores task details |
| status | String | Stores Pending or Completed |
| createdAt | Date | Stores the task creation date |

### Title

- Data type: String
- Required: Yes

The title is mandatory because every task should have a name.

### Description

- Data type: String
- Required: Yes

The description stores additional information about the task.

### Status

- Data type: String
- Enum values: Pending and Completed
- Default value: Pending

I used the `enum` property to restrict the status field to only two allowed values.

This prevents unexpected status values and maintains data consistency.

I also used `default: "Pending"` so that a newly created task automatically receives Pending status if the user does not provide one.

### CreatedAt

- Data type: Date
- Default value: Date.now

This field stores the date and time when a task is created.

Using `Date.now` as the default allows Mongoose to generate the current timestamp when a new document is created.

### Creating and Exporting the Model

After defining the schema, I created the `Task` model using `mongoose.model()`.

The model was exported so that other files, especially controllers, can import it and perform database operations.

## 4. Schema, Model, and Document – Difference

These three concepts are closely related but have different responsibilities.

- **Schema:** Defines how the data should look.
- **Model:** Provides methods to interact with the database.
- **Document:** Represents an individual record stored in the database.

In this project:

The Task schema defines the structure, the Task model provides database operations, and each created task becomes a document in the tasks collection.

Mongoose also automatically creates an `_id` field for each document.

## 5. Why Is Proper Schema Design Important?

A properly designed schema helps maintain consistent and organized data.

For example:
- Required fields prevent incomplete task records.
- Correct data types ensure fields store the expected kind of information.
- Enum validation restricts status to allowed values.
- Default values reduce the need for users to provide every field manually.

This makes future database operations easier and more reliable.

## 6. Key Takeaways

- Understood data modeling and why it is important.
- Learned the difference between schemas, models, and documents.
- Created a Mongoose schema for tasks.
- Defined the correct data types for each field.
- Used `required` for mandatory fields.
- Used `enum` to restrict status values.
- Used `default` to assign default values.
- Created and exported the Task model.

---

# Overall Learning – Days 13 to 15

During these three days, I moved from a basic Express server to a more organized backend connected to MongoDB.

| Day | Main Focus | What I Implemented |
|---|---|---|
| Day 13 | Project Structure | Routes, controllers, middleware |
| Day 14 | Database Connection | MongoDB Atlas, Mongoose, dotenv |
| Day 15 | Data Modeling | Task schema and model |

## Backend Architecture So Far

The backend now follows a structured approach:

- `server.js` – Initializes Express, registers middleware and routes, and starts the server.
- `config/db.js` – Handles the MongoDB connection.
- `routes/` – Defines API endpoints.
- `controllers/` – Contains request-handling logic.
- `models/` – Defines database schemas and models.

## Important Concepts to Remember

1. Express.js helps create backend servers and APIs.
2. Middleware processes requests during the request-response cycle.
3. `express.json()` parses incoming JSON request bodies.
4. Routes define API endpoints and controllers handle their logic.
5. MongoDB stores data in collections and documents.
6. Mongoose connects Node.js applications to MongoDB and provides schemas and models.
7. Environment variables keep configuration separate from application code.
8. A schema defines data structure and validation rules.
9. A model provides methods to interact with a MongoDB collection.
10. Data modeling helps organize data before storing it.

## Next Step

The next stage is to use the Task model in the controllers and begin implementing database operations.

The goal is to move away from the temporary JavaScript task array and start performing actual CRUD operations using MongoDB.

**Days 13–15 helped establish the foundation of the backend: organized code, database connectivity, and a properly defined data structure.**

# Backend Development – Day 16 & Day 17

## Day 16: Create Task APIs (CRUD – Part 1)

### Overview
The goal of Day 16 was to implement basic Task APIs using Node.js, Express.js, and MongoDB. I created APIs to add new tasks to the database and retrieve all existing tasks.

### What I Implemented
- Created a POST `/tasks` API to add new tasks.
- Created a GET `/tasks` API to fetch all tasks.
- Used the Task model created with Mongoose to interact with MongoDB.
- Returned structured JSON responses with success messages and task data.
- Tested both APIs using Postman.

### Approach
I used the MVC-inspired project structure to keep the application organized.

- **Routes:** Defined API endpoints and connected them to controller functions.
- **Controllers:** Handled incoming requests and application logic.
- **Models:** Used the Mongoose Task model to communicate with MongoDB.

For creating tasks, I extracted the title and description from the request body and used Mongoose's `Task.create()` method to save the task in MongoDB.

For fetching tasks, I used `Task.find()` to retrieve all task documents from the database.

### Concepts Learned
- REST API fundamentals.
- Difference between GET and POST methods.
- Understanding `req.body` and JSON request data.
- Using Mongoose methods to create and retrieve documents.
- HTTP status codes such as 200 (OK) and 201 (Created).
- Testing APIs using Postman.
- Understanding how controllers interact with database models.

---

## Day 17: Task APIs (CRUD – Part 2)

### Overview
The goal of Day 17 was to complete the CRUD operations by implementing APIs to update and delete existing tasks.

### What I Implemented
- Created a PUT `/tasks/:id` API to update an existing task.
- Created a PATCH `/tasks/:id` API to update selected task fields.
- Created a DELETE `/tasks/:id` API to remove a task.
- Used MongoDB document IDs to identify individual tasks.
- Added error handling for tasks that do not exist.
- Tested update and delete operations using Postman.

### Approach
I extended the existing task controller and route structure instead of writing all the logic inside the server file.

For updating tasks, I used Mongoose's `findByIdAndUpdate()` method. It finds a task using its MongoDB ID and updates the provided fields.

I used the `new` option to return the updated document and `runValidators` to apply schema validations during updates.

For deleting tasks, I used `findByIdAndDelete()` to find and remove a task from MongoDB.

I also handled cases where a task could not be found and returned an appropriate response.

### Concepts Learned
- Difference between PUT and PATCH.
- Understanding URL parameters using `req.params`.
- Updating documents using Mongoose.
- Deleting documents from MongoDB.
- Handling missing resources with HTTP 404 responses.
- Understanding HTTP methods such as PUT, PATCH, and DELETE.
- Improving API error handling.
- Testing different API operations using Postman.

---

## Overall Learning: CRUD Operations

After completing Day 16 and Day 17, I implemented all four basic CRUD operations:

| Operation | HTTP Method | API Endpoint | Purpose |
|---|---|---|---|
| Create | POST | `/tasks` | Create a new task |
| Read | GET | `/tasks` | Fetch all tasks |
| Update | PUT | `/tasks/:id` | Update a task |
| Partial Update | PATCH | `/tasks/:id` | Update selected task fields |
| Delete | DELETE | `/tasks/:id` | Delete a task |

### Key Takeaways
- Learned how REST APIs work in a backend application.
- Understood how React-independent backend APIs communicate with MongoDB.
- Learned how to organize API logic using routes, controllers, and models.
- Practiced database operations using Mongoose.
- Learned how to handle API requests, responses, and errors.
- Gained practical experience testing APIs with Postman.

### Next Step
The next step is to connect the React frontend with the backend APIs using the Fetch API so that tasks can be created, displayed, updated, and deleted directly through the application.

# Day 18 – Connect Frontend with Backend (Fetch API)

## Overview
On Day 18, I worked on integrating the React frontend with the Node.js backend using the Fetch API. The main goal was to replace browser-based LocalStorage data handling with backend API communication.

This step helped me understand how frontend and backend applications communicate and how data can be fetched from a server and displayed dynamically in a React application.

## What I Implemented
- Connected the React frontend with the backend APIs.
- Used the Fetch API to send HTTP requests to the backend.
- Retrieved task data from the backend.
- Used async/await to handle asynchronous API requests.
- Displayed the fetched tasks dynamically in the UI.
- Replaced LocalStorage-based task retrieval with backend data.
- Handled API responses and errors.
- Worked with CORS to allow communication between the frontend and backend running on different ports.

## Approach
1. Started the backend server and verified that the task API was working.
2. Used the Fetch API in the React application to request task data from the backend.
3. Used async/await to wait for the API response.
4. Converted the response into JSON format.
5. Stored the fetched tasks in React state using useState.
6. Used React to render the tasks dynamically.
7. Removed the dependency on LocalStorage for task management.
8. Tested the integration to ensure that the frontend correctly displayed backend data.

## Concepts Learned

- **Fetch API:** How to make HTTP requests from the frontend to the backend.
- **Async/Await:** How to handle asynchronous operations in JavaScript.
- **API Integration:** How frontend and backend communicate through API endpoints.
- **JSON:** How data is transferred between frontend and backend.
- **React State:** How fetched data can be stored and displayed using useState.
- **CORS:** Why cross-origin requests are restricted by browsers and how to configure the backend to allow them.
- **Error Handling:** How to handle failed API requests and unexpected responses.

## Outcome
Successfully connected the React frontend with the Node.js backend. Tasks are now fetched from the backend API and displayed dynamically in the application instead of relying on LocalStorage.

This was an important step toward building a full-stack Student Task Manager System.

# Backend Development – Days 19 to 26
This phase focused on completing frontend-backend integration and implementing authentication and security features in the Student Task Manager application.

The main goal was to connect task operations with the backend, manage user authentication, secure passwords, generate JWT tokens, and protect API routes.

---

# Day 19 – Add Task via Backend Integration

### Concepts Learned
- POST requests from frontend
- Axios
- Form data handling
- API integration
- Loading state
- React state management

### What Was Implemented

Connected the React frontend with the backend to create new tasks through the API.

Instead of storing newly created tasks only in frontend state or localStorage, the application sends the task data to the backend, where it is saved in MongoDB.

### Implementation Approach

1. Created a function in the Task component to handle task creation.
2. Collected title and description from the TaskModal form using FormData.
3. Sent the task data to the backend using Axios POST.
4. Backend received the request and created a new task using the Mongoose model.
5. MongoDB stored the task.
6. The backend returned the newly created task.
7. React updated its state using the returned task data.

### Loading State

Implemented loading state using React's useState.

Loading state helps provide feedback while an API request is processing and prevents users from submitting the same form multiple times.

### Key Takeaways

- How frontend communicates with backend APIs.
- How POST requests send data to the server.
- How Axios handles HTTP requests and responses.
- Why the parent component manages API calls and task state.
- How to update React state after successful API operations.

---

# Day 20 – Update and Delete Task (Full Integration)

### Concepts Learned
- State synchronization
- API-based updates
- PATCH and DELETE requests
- Axios
- React state management

### What Was Implemented

Completed task management functionality by connecting update and delete operations with backend APIs.

### Update Task

Implemented the ability to change task status from Pending to Completed.

**Implementation flow:**

1. User changes the task status.
2. React sends a PATCH request to the backend.
3. Backend receives the task ID and updated status.
4. Mongoose updates the task in MongoDB.
5. Backend returns the updated task.
6. React updates the corresponding task in its state.

Used JavaScript map() to replace the updated task without changing other tasks.

### Delete Task

Implemented task deletion through the backend API.

**Implementation flow:**

1. User clicks the delete button.
2. React sends a DELETE request with the task ID.
3. Backend deletes the task from MongoDB.
4. Backend returns a successful response.
5. React removes the deleted task from its state using filter().

### Key Takeaways

- PATCH is useful for updating selected fields.
- DELETE removes a resource.
- map() can update a specific item in an array.
- filter() can remove an item from an array.
- React state should reflect successful backend operations.
- Database and frontend state must remain synchronized.

---

# Day 21 – User Model Design

### Concepts Learned
- Mongoose schema design
- Data modeling
- Data validation
- Password storage concepts

### What Was Implemented

Created a separate User model to store user information for authentication.

The User schema contains:

- username – String
- email – String, unique
- password – String
- createdAt – Date

### Implementation Approach

1. Created a User schema using mongoose.Schema().
2. Defined the required fields and their data types.
3. Added validation rules.
4. Used unique constraints for username and email.
5. Created and exported the User model using mongoose.model().

### Important Concepts

**Schema:** Defines the structure and validation rules of documents.

**Model:** Provides methods to interact with a MongoDB collection.

**Document:** Represents an individual record stored in MongoDB.

### Key Takeaways

- How to create a separate model for users.
- Difference between a schema and a model.
- How Mongoose validation works.
- Why unique fields are important for user accounts.

---

# Day 22 – User Registration API

### Concepts Learned
- POST request handling
- Input validation
- Email validation
- Basic error handling
- MongoDB operations

### What Was Implemented

Created a user registration API:

**POST /auth/register**

The API accepts username, email, and password from the client and creates a new user in MongoDB.

### Implementation Approach

1. Created authentication routes and an authentication controller.
2. Received registration data using req.body.
3. Validated required fields.
4. Validated the email format using a regular expression.
5. Checked whether the username already exists.
6. Checked whether the email is already registered.
7. Created a user document in MongoDB.
8. Returned a successful response without exposing the password.

### Error Handling

Handled different situations:

- 400 – Missing or invalid input.
- 409 – Username or email already registered.
- 201 – User registered successfully.
- 500 – Internal server error.

### Key Takeaways

- How to create registration APIs.
- How to validate user input.
- How to check existing records using findOne().
- How to handle duplicate records.
- Why sensitive information should not be included in API responses.

---

# Day 23 – Password Hashing

### Concepts Learned
- Hashing vs encryption
- bcrypt library
- Password security
- Asynchronous operations

### What Was Implemented

Implemented password hashing during user registration using bcrypt.

Passwords are never stored as plain text in MongoDB.

### Implementation Approach

Used bcrypt.hash() before creating the user document.

The password is converted into a secure hash, and that hash is stored in the database.

### Important Concepts

**Hashing:** A one-way process that converts input into a hash.

**Encryption:** A reversible process that uses a key to protect and recover information.

**bcrypt:** A password-hashing library designed to securely store passwords.

Example:

- Original password: password123
- Stored value: bcrypt-generated password hash

The original password cannot be recovered from the hash through normal decryption.

### Key Takeaways

- Why plain-text password storage is unsafe.
- Difference between hashing and encryption.
- How bcrypt.hash() works.
- Why passwords should be hashed before database insertion.
- Why the original password must never be returned in API responses.

---

# Day 24 – User Login API

### Concepts Learned
- Authentication flow
- Password comparison
- bcrypt.compare()
- API error handling

### What Was Implemented

Created a login API:

**POST /auth/login**

The API verifies user credentials using the registered email and password.

### Implementation Approach

1. Received email and password from the client.
2. Validated the required fields.
3. Normalized the email.
4. Searched for the user using User.findOne().
5. Checked whether the user exists.
6. Compared the entered password with the stored password hash using bcrypt.compare().
7. Returned a successful login response if the credentials matched.

### Important Concepts

**bcrypt.compare():** Compares a plain-text password entered during login with the stored bcrypt hash.

It returns true if the password matches and false otherwise.

The password is not decrypted or compared directly with the hash.

### Key Takeaways

- How login authentication works.
- How to find users in MongoDB.
- How bcrypt.compare() verifies passwords.
- Why the same generic error message should be used for an unknown email and incorrect password.
- Difference between registration and login.

---

# Day 25 – JWT Token Generation

### Concepts Learned
- JSON Web Tokens
- JWT structure
- Header, Payload, Signature
- Token expiration
- Environment variables

### What Was Implemented

Implemented JWT generation after successful login.

Installed the jsonwebtoken package and configured a secret key and token expiration time using environment variables.

### JWT Structure

A JWT contains three parts:

**1. Header**

Contains the token type and signing algorithm.

**2. Payload**

Contains information about the user, such as the MongoDB user ID.

**3. Signature**

Used to verify the authenticity and integrity of the token.

### Implementation Approach

After successful password verification:

1. Generated a JWT using jwt.sign().
2. Included the user's MongoDB ID in the payload.
3. Used JWT_SECRET from the .env file.
4. Configured an expiration time.
5. Returned the token in the login response.

### Important Concepts

- jwt.sign() generates a signed token.
- JWT_SECRET is used to sign the token.
- expiresIn defines how long the token remains valid.
- The JWT payload is encoded, not encrypted.
- Sensitive information such as passwords should never be stored in the payload.

### Key Takeaways

- How JWT authentication works.
- What the three JWT parts represent.
- How to generate a token after successful login.
- Why secret keys should be stored securely.
- Why token expiration is important.

---

# Day 26 – Authentication Middleware

### Concepts Learned
- Express middleware
- Middleware chaining
- JWT verification
- Authorization header
- Protected routes

### What Was Implemented

Created authentication middleware to protect task API routes using JWT.

The middleware verifies the token before allowing a request to reach the task controller.

### Implementation Approach

1. Created an authMiddleware.js file inside the middleware folder.
2. Extracted the JWT from the Authorization header.
3. Checked whether the token was provided in Bearer format.
4. Verified the token using jwt.verify().
5. Extracted decoded user information.
6. Attached the decoded information to req.user.
7. Called next() to continue the request if verification succeeded.
8. Returned an unauthorized response if the token was missing, invalid, or expired.

### Middleware Chaining

Express middleware receives three main arguments:

- req – Request object.
- res – Response object.
- next – Passes control to the next middleware or route handler.

The next() function allows the request to continue.

### Protected Routes

Applied authentication middleware to task routes using router.use().

All task operations now require a valid JWT:

- GET /tasks
- POST /tasks
- PUT /tasks/:id
- PATCH /tasks/:id
- DELETE /tasks/:id

Registration and login routes remain public because users need to register and log in before receiving a token.

### Key Takeaways

- How Express middleware works.
- How middleware chaining works.
- How to extract a Bearer token.
- How jwt.verify() checks token validity.
- How to attach decoded user information to req.user.
- How to protect API routes.
- Why unauthorized requests must be blocked.

---

# Important Security Concepts

### 1. How JWT Works

JWT is generated after successful login. The frontend receives the token and sends it with future protected API requests.

The backend verifies the token using the secret key before allowing access.

### 2. Why Password Hashing Is Required

Passwords should never be stored in plain text.

bcrypt converts passwords into hashes before database storage. During login, bcrypt.compare() verifies the entered password against the stored hash.

### 3. Authentication vs Authorization

**Authentication:** Verifies who the user is.

**Authorization:** Determines what the authenticated user is allowed to access.

For example, authentication verifies that a user is logged in, while authorization ensures that the user can access only their own tasks.

### 4. User Data Protection

Protecting routes with JWT is not enough by itself.

The backend must also check task ownership before allowing a user to read, update, or delete a task.

A valid token should never give one user access to another user's private data.

---

# Overall Learning Outcomes (Days 19–26)

During these days, I learned how to:

- Integrate React with backend APIs.
- Perform Create, Read, Update, and Delete operations.
- Manage frontend state after API responses.
- Create a separate User model.
- Build registration and login APIs.
- Validate user input.
- Hash passwords using bcrypt.
- Verify passwords during login.
- Generate JWT tokens.
- Understand JWT structure and expiration.
- Create authentication middleware.
- Protect backend routes using JWT.
- Understand the difference between authentication and authorization.
- Recognize why user-specific data access must be enforced.

## Conclusion

This phase helped me move from basic CRUD operations to authentication and backend security.

The application can now register users, securely store their passwords, authenticate users through login, generate JWT tokens, and protect task API routes using authentication middleware.

The next step is to connect authenticated users with their tasks and ensure that each user can access and manage only their own data.

# Day 27 – Associate Tasks with Users

## Task Title
Associate Tasks with Users

## Overview
In this task, I implemented a relationship between users and tasks in the backend. Previously, tasks were stored without being associated with a particular user. Now, each task is linked to the user who created it.

This ensures that users can only access and manage their own tasks.

## Concepts Learned

- **Data Relationships:** Understanding how different collections are connected in MongoDB.
- **MongoDB Referencing:** Using ObjectId to reference documents from another collection.
- **Mongoose Schema:** Adding a `userId` field to the Task model.
- **Filtering Data:** Using queries to retrieve tasks belonging to a specific user.
- **Data Isolation:** Ensuring one user cannot access another user's tasks.
- **JWT Authentication:** Getting the authenticated user's ID from the verified token.

## Implementation

### 1. Updated Task Model
- Added a `userId` field to the Task schema.
- Used `mongoose.Schema.Types.ObjectId` to reference the User model.
- Made the `userId` field required.

### 2. Associate Tasks with Users
- When a user creates a task, their ID is stored in the task document.
- The user ID is obtained from the authenticated user's information.

### 3. Filter Tasks by User
- Updated the GET tasks API to retrieve only tasks belonging to the logged-in user.
- Used `userId` in MongoDB queries to filter the results.

### 4. Secure Task Operations
- Ensured that users can only update or delete their own tasks.
- Used both the task ID and authenticated user's ID when performing update and delete operations.

## What I Learned

- How to establish relationships between MongoDB collections.
- How referencing works using ObjectId.
- How to connect users with their tasks.
- How to filter database records using multiple conditions.
- Why user-specific data isolation is important.
- How JWT authentication helps identify the logged-in user.

## Conclusion
By completing this task, I learned how to associate database records with individual users. My Student Task Manager application now supports user-specific task management, ensuring that each user can access and manage only their own tasks.
# Day 28 – Frontend Authentication Integration

## Task Title
Frontend Authentication Integration

## Overview
In this task, I connected the React frontend with the backend authentication APIs. Previously, login and registration were handled on the frontend. Now, users can register and log in using the backend.

After successful login, the backend generates a JWT token, which is stored in the frontend and used to authenticate API requests.

I also implemented protected dashboard access so that only authenticated users can access the dashboard.

## Concepts Learned

- **Axios:** Making HTTP requests from React to the backend.
- **Token Storage:** Storing the JWT token after successful login.
- **JWT Authentication:** Understanding how tokens are used to verify users.
- **Authorization Headers:** Sending tokens with API requests.
- **React State Management:** Managing login and authentication states.
- **Protected Routes:** Preventing unauthenticated users from accessing protected pages.
- **Authentication Flow:** Connecting frontend login and registration with backend APIs.

## Implementation

### 1. Login Integration
- Connected the login form with the backend login API.
- Sent user email and password using Axios.
- Received the JWT token after successful authentication.
- Stored the token in browser storage.
- Redirected the user to the dashboard after successful login.

### 2. Registration Integration
- Connected the registration form with the backend registration API.
- Sent username, email, and password to the backend.
- Handled successful registration and error responses.

### 3. Token Storage
- Stored the JWT token after successful login.
- Used the stored token for authenticated API requests.
- Removed the token during logout.

### 4. Send Token with API Requests
- Used the Authorization header to send the JWT token.
- Followed the Bearer token format.
- Connected authenticated frontend requests with backend APIs.

### 5. Protect Dashboard Access
- Checked authentication before displaying the dashboard.
- Prevented users without a valid login session from accessing protected content.
- Redirected unauthenticated users to the login page.

### 6. Logout Functionality
- Removed the stored authentication token.
- Cleared the authenticated frontend state

# Day 29 – Protected Routes (Frontend + Backend)

## Task Title
Protected Routes (Frontend + Backend)

## Overview
In this task, I implemented route protection in both the frontend and backend of my Student Task Manager application.

The main goal was to prevent users who are not logged in from accessing the dashboard or protected task APIs.

I used JWT authentication to verify users and conditional rendering in React to control which pages users can access.

## Concepts Learned

- **Route Guarding:** Restricting access to certain pages based on authentication.
- **Conditional Rendering:** Displaying components based on conditions.
- **JWT Verification:** Checking whether a token is valid.
- **Authentication Middleware:** Verifying tokens before allowing API requests.
- **Token Expiry:** Understanding what happens when a JWT token expires.
- **Frontend and Backend Security:** Protecting both UI pages and API endpoints.

## Implementation

### 1. Protect Dashboard Access
- Checked whether an authentication token exists.
- Allowed authenticated users to access the dashboard.
- Redirected unauthenticated users to the login page.
- Used conditional rendering to control dashboard visibility.

### 2. Backend Route Protection
- Used JWT authentication middleware.
- Extracted the token from the Authorization header.
- Verified the token using the JWT secret.
- Allowed the request to continue only if the token was valid.
- Returned an unauthorized response if authentication failed.

### 3. Handle Token Expiry
- Checked the token's validity during API requests.
- Handled expired or invalid token responses.
- Removed the invalid token from browser storage.
- Redirected the user to the login page when the session expired.

### 4. Secure Task APIs
- Protected task-related backend routes.
- Ensured that only authenticated users could create, read, update, and delete tasks.
- Used the authenticated user's ID to maintain user-specific access.

## What I Learned

- Why protecting frontend pages alone is not enough.
- How frontend route guarding works.
- How JWT middleware protects backend APIs.
- How to verify authentication tokens.
- What happens when a JWT expires.
- Why backend authorization is important for preventing unauthorized access.
- How frontend and backend security work together.

## Conclusion
By completing this task, I learned how to protect both frontend pages and backend APIs. Now, unauthenticated users cannot access the dashboard or perform protected task operations. This made my application more secure.


# Day 30 – Authentication System Integration

## Task Title
Authentication System Integration

## Overview
In this task, I finalized the complete authentication system of my Student Task Manager application.

I connected registration, login, JWT authentication, protected routes, and user-specific task management into one complete flow.

Now, users can register an account, log in, access their dashboard, manage their own tasks, and log out.

I also implemented persistent login functionality so that users can remain logged in after refreshing the page, as long as their authentication token is valid.

## Concepts Learned

- **End-to-End Integration:** Connecting frontend and backend features into one working application.
- **Authentication Flow:** Understanding the complete registration and login process.
- **JWT:** Using tokens to authenticate users.
- **Password Hashing:** Storing passwords securely using bcrypt.
- **Persistent Login:** Maintaining authentication state after a page refresh.
- **User-Specific Data:** Connecting tasks with individual users.
- **Error Handling:** Handling invalid credentials, duplicate accounts, expired tokens, and API errors.
- **Logout:** Ending the user's authenticated session.

## Implementation

### 1. Complete Registration Flow
- Connected the registration form with the backend API.
- Validated user details.
- Checked for existing users.
- Hashed passwords using bcrypt before saving them in MongoDB.
- Stored registered user information in the database.

### 2. Login Integration
- Connected the login form with the backend login API.
- Verified user credentials.
- Compared the entered password with the hashed password using bcrypt.
- Generated a JWT token after successful authentication.
- Stored the received token in the frontend.

### 3. Dashboard Access
- Allowed users to access the dashboard after successful login.
- Protected dashboard access using authentication checks.
- Prevented unauthenticated users from accessing protected pages.

### 4. User-Specific Task Management
- Connected tasks with users using the `userId` field.
- Stored the authenticated user's ID when creating a task.
- Retrieved only tasks belonging to the logged-in user.
- Restricted update and delete operations to the task owner.

### 5. Persistent Login Session
- Retrieved the stored token when the application loaded.
- Used the token to maintain the authentication session.
- Sent the token with protected API requests.
- Handled invalid or expired tokens by ending the session and redirecting to login.

### 6. Logout Functionality
- Removed the authentication token from browser storage.
- Cleared the frontend authentication state.
- Redirected the user to the login page.
- Prevented access to protected dashboard features after logout.

### 7. Error Handling
- Handled invalid email and password.
- Handled duplicate registration attempts.
- Handled missing or invalid authentication tokens.
- Handled expired sessions and backend API errors.
- Displayed appropriate error messages in the frontend.

## Complete Authentication Flow

1. User registers an account.
2. Backend validates the information and hashes the password.
3. User logs in with email and password.
4. Backend verifies credentials and generates a JWT token.
5. Frontend stores the token.
6. User accesses the protected dashboard.
7. Frontend sends the token with protected API requests.
8. Backend verifies the token and identifies the user.
9. User can manage only their own tasks.
10. User logs out and the authentication token is removed.

## What I Learned

- How a complete authentication system works.
- How React communicates with backend authentication APIs.
- How password hashing protects user credentials.
- How JWT is used for authentication.
- How to maintain login sessions.
- How to protect frontend pages and backend APIs.
- How to establish relationships between users and tasks.
- How to implement user-specific CRUD operations.
- How to handle authentication errors.
- How different parts of a MERN stack application work together.

## Conclusion
By completing this task, I finalized the authentication system of my Student Task Manager application.

I learned how to connect frontend authentication, backend APIs, MongoDB, bcrypt, and JWT into one complete system.

The application now supports user registration, login, protected dashboard access, persistent sessions, user-specific task management, and logout functionality.


## Day 31 – Project Planning: Student Task Manager (Production Upgrade)

### Overview
The goal of this task was to plan the production upgrade of the existing Student Task Manager System. Before implementing new features, I reviewed the overall system structure and planned the features, API endpoints, database schemas, and application architecture.

### 1. Features List

**Authentication**
- User registration
- User login using JWT authentication
- Password hashing using bcrypt
- Protected routes
- Logout functionality
- Persistent login session

**User Management**
- View user profile
- Update user profile
- Delete user account

**Task Management**
- Create new tasks
- View all personal tasks
- View individual task details
- Update task information
- Delete tasks
- Change task status (Pending / Completed)

**Dashboard**
- Display total tasks
- Display completed tasks
- Display pending tasks

**Security and Validation**
- JWT-based authentication
- User-specific task access
- Input validation
- Proper error handling
- Password protection

**Future Features**
- Task priority (Low, Medium, High)
- Task due dates
- Search and filter tasks
- Pagination
- Forgot and reset password

### 2. API Endpoint Planning

All API endpoints will use the `/api` prefix.

#### Authentication APIs

Base URL: `/api/auth`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/register` | Register a new user | Public |
| POST | `/login` | Authenticate user and generate JWT | Public |
| GET | `/me` | Get logged-in user details | Protected |
| POST | `/logout` | Logout user | Protected |

#### User APIs

Base URL: `/api/users`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/me` | Get user profile | Protected |
| PATCH | `/me` | Update user profile | Protected |
| DELETE | `/me` | Delete user account | Protected |

#### Task APIs

Base URL: `/api/tasks`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/` | Create a task | Protected |
| GET | `/` | Get logged-in user's tasks | Protected |
| GET | `/:id` | Get a specific task | Protected |
| PATCH | `/:id` | Update a task | Protected |
| DELETE | `/:id` | Delete a task | Protected |

#### Dashboard APIs

Base URL: `/api/dashboard`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/stats` | Get total, pending and completed task counts | Protected |

### 3. Database Schema Planning

The application will use MongoDB with two main collections.

#### Users Collection

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique user ID |
| username | String | User's username |
| email | String | Unique email address |
| password | String | Hashed password |
| createdAt | Date | Account creation date |
| updatedAt | Date | Last update date |

#### Tasks Collection

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique task ID |
| title | String | Task title |
| description | String | Task description |
| status | String | Pending or Completed |
| userId | ObjectId | Reference to the Users collection |
| dueDate | Date | Task deadline |
| priority | String | Low, Medium or High |
| createdAt | Date | Task creation date |
| updatedAt | Date | Last update date |

**Database Relationship**

One user can have multiple tasks. Each task belongs to one user through the `userId` field.

This relationship helps maintain user-specific task data and prevents users from accessing tasks belonging to other users.

### 4. System Architecture

The application follows a layered architecture.

```text
                 STUDENT
                    |
                    v
              REACT FRONTEND
                    |
                    | HTTP Requests (Axios)
                    v
              EXPRESS SERVER
                    |
                    v
             JWT AUTH MIDDLEWARE
                    |
                    v
                API ROUTES
                    |
                    v
                CONTROLLERS
                    |
                    v
              MONGOOSE MODELS
                    |
                    v
                 MONGODB
```

**Architecture Components**

- **React Frontend:** Handles the user interface, forms, dashboard and task interactions.
- **Axios:** Sends HTTP requests from the frontend to the backend.
- **Express Server:** Handles incoming API requests and routes them to the appropriate endpoints.
- **JWT Middleware:** Verifies authentication tokens and identifies logged-in users.
- **Routes:** Define API endpoints and connect them to controllers.
- **Controllers:** Handle application logic, validation, database operations and API responses.
- **Mongoose Models:** Define database schemas and interact with MongoDB.
- **MongoDB:** Stores user and task information.

### 5. Request Flow

When a logged-in user creates a task:

1. The user enters task details in the React frontend.
2. Axios sends a POST request to the backend with the task data.
3. JWT middleware verifies the authentication token.
4. The controller validates the incoming data.
5. The controller associates the task with the authenticated user's ID.
6. Mongoose saves the task in MongoDB.
7. The backend sends a response to the frontend.
8. React updates the task list.

### 6. Concepts Learned

- Basic system design and application architecture.
- Breaking an application into separate functional modules.
- Planning REST API endpoints.
- Designing MongoDB collections and relationships.
- Understanding one-to-many relationships.
- Separating routes, controllers and models.
- Understanding authentication and authorization in the overall system.
- Planning features before starting implementation.

### Conclusion

This planning phase helped me understand how to organize the Student Task Manager System for a production-oriented upgrade. It also provided a clear structure for future development by defining the application's features, API endpoints, database design and request flow before implementation begins.

# Days 32–34: Backend Refactoring, Advanced Task Features & Pagination

## Project: Student Task Manager System

### Overview

## Day 32 – Backend Refactoring (Clean Architecture)

### Objective
Refactor the existing backend into a clean and organized folder structure by separating different responsibilities.

### Concepts Learned
- MVC (Model-View-Controller) Pattern
- Code Modularization
- Separation of Concerns
- Routes and Controllers
- Middleware
- Code Maintainability

### Implementation

I reorganized the backend code to make it easier to understand, manage, and extend.

Instead of keeping routes, database operations, and request-handling logic together, I separated them into different files and folders.

### Folder Structure

```text
Backend/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   │
│   └── server.js
│
├── .env
├── .gitignore
└── package.json
```

### What I Implemented

- Separated API routes from controller logic.
- Kept database schemas inside the models folder.
- Moved authentication-related middleware into a separate folder.
- Organized authentication and task-related functionality into different route and controller files.
- Kept database connection configuration separate from the main server file.

### Approach

I followed the MVC pattern to give each part of the backend a specific responsibility.

- **Models:** Handle database schemas and data structure.
- **Controllers:** Handle request processing and application logic.
- **Routes:** Define API endpoints and connect them to controllers.
- **Middleware:** Handle common operations such as authentication and token verification.

### Learning Outcome

I understood how a well-organized backend makes a project easier to maintain, debug, and scale. I also learned why separating responsibilities is important when working on larger applications.

---

## Day 33 – Advanced Task Features

### Objective
Enhance task functionality by implementing filtering, sorting, and searching using query parameters.

### Concepts Learned

- Query Parameters
- MongoDB Query Filtering
- Sorting Logic
- Search Functionality
- Mongoose Queries
- Dynamic API Responses

### Implementation

I improved the task listing API to allow users to retrieve tasks based on different conditions instead of always fetching every task.

### Features Implemented

**1. Filter Tasks by Status**

Added the ability to filter tasks based on their status.

Examples:

```http
GET /tasks?status=Pending
GET /tasks?status=Completed
```

This allows users to view only pending or completed tasks.

**2. Sort Tasks by Date**

Implemented sorting functionality to display tasks according to their creation date.

Examples:

```http
GET /tasks?sort=asc
GET /tasks?sort=desc
```

- `asc`: Oldest tasks first.
- `desc`: Newest tasks first.

**3. Search Tasks by Title**

Added search functionality to find tasks using their titles.

Example:

```http
GET /tasks?search=assignment
```

This helps users quickly find specific tasks without manually going through the entire task list.

### Approach

I used Express query parameters to receive filtering, sorting, and searching conditions from the frontend.

These parameters were used to build MongoDB queries with Mongoose.

I also combined the conditions so users could filter, sort, and search tasks together.

Example:

```http
GET /tasks?status=Pending&sort=desc&search=assignment
```

### Learning Outcome

I learned how query parameters work in Express and how to use Mongoose queries to retrieve specific data from MongoDB.

I also understood how multiple conditions can be combined to create more flexible APIs.

---

## Day 34 – Pagination Implementation

### Objective

Implement pagination in the task listing API to handle large amounts of task data efficiently.

### Concepts Learned

- Pagination Logic
- Query Parameters
- Limit and Skip
- Mongoose `skip()` and `limit()`
- Page Navigation
- API Response Structure

### Implementation

Previously, the task listing API returned all tasks at once. This could become inefficient when the database contains a large number of records.

To improve this, I implemented pagination so that tasks are returned in smaller groups.

### Features Implemented

**1. Page Number**

Users can specify which page of tasks they want to retrieve.

Example:

```http
GET /tasks?page=1
GET /tasks?page=2
```

**2. Limit Results Per Page**

Added a limit parameter to control how many tasks are returned on each page.

Example:

```http
GET /tasks?page=1&limit=10
```

This returns a maximum of 10 tasks per page.

**3. Page Navigation**

Implemented pagination using Mongoose's `skip()` and `limit()` methods.

The pagination calculation works as follows:

```javascript
const skip = (page - 1) * limit;

const tasks = await Task.find()
  .skip(skip)
  .limit(limit);
```

For example:

- Page 1 skips 0 tasks.
- Page 2 skips the first 10 tasks.
- Page 3 skips the first 20 tasks.

**4. Pagination Response**

Structured the API response to include pagination information along with the task data.

Example response:

```json
{
  "success": true,
  "data": {
    "tasks": [],
    "currentPage": 1,
    "totalPages": 5,
    "totalTasks": 50,
    "limit": 10
  }
}
```

This information helps the frontend understand how many pages are available and which page is currently displayed.

### Approach

I used query parameters to receive the requested page number and limit from the frontend.

Then I calculated the number of records to skip and used Mongoose's `skip()` and `limit()` methods to retrieve only the required tasks.

I also used the total task count to calculate the total number of available pages.

### Learning Outcome

I learned how pagination works and why it is important when handling large datasets.

I also understood how to structure API responses so that the frontend can implement page navigation easily.

---

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- JWT Authentication
- Postman

---

## Overall Learning Outcomes (Days 32–34)

After completing these tasks, I improved my understanding of backend development and API design.

Key things I learned:

- How to organize a backend using a clean folder structure.
- How MVC helps separate different responsibilities.
- How to write reusable and maintainable code.
- How to use query parameters for filtering and searching.
- How to implement sorting using MongoDB and Mongoose.
- How pagination works using `skip()` and `limit()`.
- How to return structured API responses.
- How to handle larger datasets more efficiently.

## Conclusion

Improved the structure and functionality of my Student Task Manager System.

I moved from a basic backend implementation towards a more organized and feature-rich backend. The project now has a better foundation for adding more advanced features in the future.

This experience also helped me understand how real-world backend applications organize code, process queries, and handle larger amounts of data.