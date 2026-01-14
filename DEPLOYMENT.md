# Deployment Guide for Lumina Video Sharing App

This application is designed to be deployed on **Vercel** with **MongoDB Atlas**.

## Prerequisites

1.  **MongoDB Atlas**: Create a free cluster and get your connection string.
2.  **Vercel Account**: Sign up at [vercel.com](https://vercel.com).
3.  **Vercel CLI** (Optional): Useful for local testing.

## Step 1: Database Setup

1.  Log in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2.  Create a new Database and Collection (optional, Mongoose will create them automatically).
3.  Go to **Network Access** and allow access from `0.0.0.0/0` (required for Vercel's dynamic IPs).
4.  Copy your connection string and replace `<password>` with your actual database user password.

## Step 2: Vercel Project Setup

1.  Push your code to a GitHub/GitLab/Bitbucket repository.
2.  Import the repository into Vercel.
3.  In the **Environment Variables** section, add the following:
    - `MONGODB_URI`: Your MongoDB Atlas connection string.
    - `ACCESS_TOKEN_SECRET`: A long random string (e.g., `openssl rand -base64 32`).
    - `REFRESH_TOKEN_SECRET`: Another long random string.

## Step 3: Vercel Blob Storage Integration

1.  After the project is created in Vercel, go to the **Storage** tab in your dashboard.
2.  Select **Blob** and click **Create**.
3.  Follow the instructions to connect the Blob store to your project.
4.  Vercel will automatically add the `BLOB_READ_WRITE_TOKEN` to your environment variables.
5.  **Redeploy** your application to ensure the new variable is available.

## Step 4: Verification

1.  Visit your deployment URL.
2.  Try signing up for a new account.
3.  Upload a small video file to test the Vercel Blob integration.
4.  Generate a share link and verify it works in an incognito window.

## Local Development

To run locally, create a `.env.local` file with the variables mentioned above and run:

```bash
npm install
npm run dev
```

Note: To test Blob uploads locally, you'll need to set `BLOB_READ_WRITE_TOKEN` in your `.env.local`. You can get this from the Vercel Dashboard -> Storage -> Blob -> Settings.
