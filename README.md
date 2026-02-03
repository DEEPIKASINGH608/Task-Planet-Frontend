TaskPlanet-Client
1. Overview
Project Name: TaskPlanet Frontend

Primary Goal: To provide a high-performance, interactive user interface for social networking.

Live Deployment: https://task-planet-client.onrender.com

Architecture: Single Page Application (SPA) built with React.

2. Technical Features
Dynamic Content Loading: Uses Axios to fetch and synchronize data from the Vercel backend.

Advanced Animations: Integrated Framer Motion to handle layout transitions and component entrance effects.

Component-Based Design: Modular architecture for high reusability (e.g., separate components for PostCard, Navbar, and AuthForm).

Environment Configuration: Implements dynamic API URL switching via process.env.REACT_APP_API_URL.

3. Local Setup & Installation
Prerequisites: Ensure you have Node.js (v16+) and npm installed.

Step 1: Clone Repo git clone https://github.com/DEEPIKASINGH608/your-frontend-repo.git

Step 2: Install Dependencies npm install

Step 3: Setup Environment Variables Create a .env file in the root folder: REACT_APP_API_URL=http://localhost:5000

Step 4: Run Locally npm start (App will run at http://localhost:3000)

4. Deployment Configuration (Render)
Build Command: npm run build

Publish Directory: build

Redirects: Added a "Rewrite" rule (/* to /index.html) to prevent 404 errors on page refreshes.