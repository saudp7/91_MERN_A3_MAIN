# Assignment 3 - React Project
## Overview

This project demonstrates the use of **React** for building a frontend application with the following features:

1. Components created using **React CDN** (for Q1).  
2. Vite-based React application with **Bootstrap**, **React Router**, and multiple components (for Q2 & Q3).  
3. CRUD functionality implemented entirely in the frontend using **React state** (no backend required).  

---

## Features

### **Q1: Components using CDN Approach**
- Two simple components created using React CDN.
- Displayed directly in HTML using `<script>` tags.
- Example message displayed:

Welcome to React CDN Example
This is the second component created using the CDN approach.
Developed by Saud Patel

markdown
Copy code

---

### **Q2: Vite-Based React App**
- **Setup:**
  - Vite-based React project.
  - Bootstrap for styling.
  - React Router for navigation.

- **Components:**
  1. **Home** – Landing page.  
  2. **About** – Information page.  
  3. **ConditionalRender** – Demonstrates conditional rendering.  
  4. **ListRender** – Demonstrates rendering a list.  
  5. **NestedComponent** – Demonstrates nested components and children.  
  6. **FormUseState** – Form handling using `useState`.  
  7. **FormUseRef** – Form handling using `useRef`.  
  8. **DigitalClock** – Displays live digital clock using `useState` and `useEffect`.  
  9. **LiveValidation** – Form with live validation.  
  10. **DataFilter** – Filter list items in real-time.  
  11. **CrudFrontend** – Full CRUD operations using React state (no backend).

---

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd <project-folder>
Install dependencies:

bash
Copy code
npm install
Run the development server:

bash
Copy code
npm run dev
Open the URL printed in the terminal (usually http://localhost:5173) in your browser.

Usage
Use the navigation bar to access different components.

Test CRUD functionality by adding and deleting items in CRUD component.

Explore other components for conditional rendering, forms, validation, live filtering, and digital clock.

Notes
Q1 components are only for demonstration and use React CDN, independent of the Vite project.

Q2 & Q3 are implemented in Vite React App with Bootstrap and React Router.

CRUD functionality works entirely on frontend state (no backend required for testing).
