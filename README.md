# Sports News API

A RESTful API built with Express.js and MongoDB for managing sports, tours, matches, and related news articles.

## Features

- Manage sports, tours, matches, and news articles.
- Fetch matches by tour name or match ID.
- Create news articles linked to matches or tours.
- Retrieve news by match, tour, or sport.
- Robust error handling and validation.

## Technologies Used

- Node.js
- Express.js
- MongoDB & Mongoose
- dotenv

## Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd <project-directory>
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Create a `.env` file in the root directory.
   - Add the following (replace with your actual values):
     ```
     PORT=your_port_number
     MONGO_URI=your_mongodb_connection_string
     ```

4. **Start the server:**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

## API Endpoints

### Root
- `GET /api/`  
  Welcome message.

### Data Creation 
- POST /api/sports
  Creates a new sport.
  Body: { "name": "SportName" }

- POST /api/tours
  Creates a new tour.
  Body: { "name": "TourName", "sportId": "..." }

- POST /api/matches
  Creates a new match.
  Body: { "tourId": "...", "startTime": "...",    "format": "..." }

### Matches
- `GET /api/matches/by-tour?tourName=TourName`  
  Get matches by tour name.
- `GET /api/matches/:matchId`  
  Get match details by match ID.

### News
- `POST /api/news`  
  Create a news article.  
  **Body:**  
  - `title` (string, required)
  - `description` (string, required)
  - `matchId` (string, optional) *or* `tourId` (string, optional, but not both)

- `GET /api/news/match/:matchId`  
  Get news by match ID.

- `GET /api/news/tour/:tourId`  
  Get news by tour ID.

- `GET /api/news/sport/:sportId`  
  Get news by sport ID.

## Project Structure

```
project/
│
├── model/
│   ├── matchModel.js
│   ├── newsModel.js
│   ├── sportModel.js
│   └── tourModel.js
│
├── controller/
│   ├── matchController.js
│   └── newsController.js
│
├── route/
│   └── apiRoutes.js
│
├── index.js
├── package.json
├── .env
└── .gitignore
```

## Error Handling

- Validation errors return status 400 with details.
- Duplicate key errors return status 409.
- All other errors return status 500 (or the    appropriate status code).