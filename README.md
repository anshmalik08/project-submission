🧰 1. Setup (from ZIP or Download)

Download the ZIP I gave you:
react-course-explorer.zip

Extract it somewhere on your system (e.g. C:\projects\react-course-explorer).

Open the folder in VS Code or your editor:

Right-click → Open with Code

Or open VS Code → File → Open Folder… → select react-course-explorer

💻 2. Install Dependencies

In the project root (react-course-explorer):

Open a terminal:

VS Code → Terminal → New Terminal

Or use Command Prompt / PowerShell inside that folder

Run:

npm install


This will install:

React, React DOM

React Router DOM

Tailwind CSS + PostCSS + Autoprefixer

react-markdown, remark-gfm

react-syntax-highlighter

Vite

🚀 3. Run the App Locally (Dev Mode)

From the same folder:

npm run dev


Then:

Terminal will show something like:
Local: http://localhost:5173/

Open that URL in your browser.

You should see:

Top navbar with Courses and Admin tabs

Left sidebar listing courses, topics, subtopics

Main area with Markdown content + “Mark as completed” button

🏗️ 4. Build for Production

When you want a production build (for deployment):

npm run build


This creates an optimized bundle inside the dist/ folder.

You can preview the production build:

npm run preview


Then open the URL shown (usually http://localhost:4173).

🌐 5. Deploy to GitHub

Create a new repo on GitHub (e.g. react-course-explorer).

In your project folder, run:

git init
git add .
git commit -m "Initial commit: React Course Explorer"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main


Now you have a public GitHub repo link to share.
