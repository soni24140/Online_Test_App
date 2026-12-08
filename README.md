# Online Test Portal

This app lets students take online tests and review their results. Admins can manage the questions.

## What you need

- Node.js 20 or later
- npm
- A MongoDB database

## Start the app

1. Create a file called `backend/.env` and add your MongoDB connection string and a secret key:

   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_long_random_secret
   CLIENT_ORIGIN=http://localhost:5173
   ```

2. In a terminal, go to the project folder and run:

   ```sh
   npm install
   npm install --prefix backend
   npm install --prefix frontend
   npm run seed --prefix backend
   npm run dev
   ```

3. Open http://localhost:5173 in your browser.

To make an account an admin, sign up in the app, then run this command with that account's email:

```sh
npm run admin:promote --prefix backend -- you@example.com
```
