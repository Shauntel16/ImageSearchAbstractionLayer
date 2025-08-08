Image Search Abstraction Layer
A full-stack JavaScript application for searching images using the Pixabay API and viewing recent search queries. Built for the freeCodeCamp API Projects challenge.
Features

Search for images by keyword (e.g., /query/lolcats%20funny?page=10).
Paginate through search results using the ?page= parameter.
View a list of recent search queries at /recent.

Setup

Clone the repository:git clone https://github.com/your-username/image-search-api.git
cd image-search-api


Install dependencies:npm install


Create a .env file in the root directory and add your Pixabay API key:PIXABAY_API_KEY=your-api-key-here


Start the server:npm start

For development with auto-restart:npm run dev


Open http://localhost:3000 in your browser.

Deployment

Deploy to a platform like Render or Vercel.
Ensure the .env file is configured in the hosting platform's environment variables.

API Endpoints

GET /query/:search?page=<number>: Returns image URLs, descriptions, and source page URLs.
GET /recent: Returns a list of recent search queries.

Technologies

Node.js, Express
Pixabay API
HTML, CSS, JavaScript
