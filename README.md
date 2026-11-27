# Naveen's Portfolio

A responsive React portfolio with an Express API and MongoDB-backed contact form.

## Requirements

- Node.js 18+
- MongoDB running locally, or a MongoDB connection string

## Setup

1. Install dependencies from the project root:

   ```sh
   npm install
   ```

2. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI` to your MongoDB connection string.
3. Start the frontend and API:

   ```sh
   npm run dev
   ```

The portfolio runs at `http://localhost:5173`; the API runs at `http://localhost:5000`. The contact form stores submissions in the `contactmessages` MongoDB collection.

To build the frontend for production, run `npm run build`. Start the API with `npm start`.

## Profile details to personalize

- Replace the generic Infosys certification title in `client/src/App.jsx` with the exact course name, issue date, and credential link.
- Update the profile links in the `profile` object in `client/src/App.jsx`.
- Confirm project dates, live demo URLs, and education details before publishing.
