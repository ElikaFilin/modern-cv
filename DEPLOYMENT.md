# How to Publish Your CV Website

To get a link that you can send to recruiters, you need to "deploy" your website. Here are the 3 best ways to do it.

## Option 1: Vercel (Recommended for Professional CVs)
**Best for:** Permanent link, fast performance, automatic updates when you push to GitHub.

1.  **Create a GitHub Repository**:
    - Go to [GitHub.com](https://github.com) and create a new repository named `modern-cv`.
    - Run these commands in your terminal (I have already initialized git for you):
      ```bash
      git remote add origin https://github.com/YOUR_USERNAME/modern-cv.git
      git branch -M main
      git push -u origin main
      ```
2.  **Deploy on Vercel**:
    - Go to [Vercel.com](https://vercel.com) and sign up with GitHub.
    - Click "Add New Project".
    - Import your `modern-cv` repository.
    - Click "Deploy".
    - **Result**: You will get a link like `https://elika-filin-cv.vercel.app`.

## Option 2: Netlify (Great Alternative)
**Best for:** Drag-and-drop deployment (no command line needed).

1.  **Build your project** (I have already done this):
    - The `dist` folder in your project contains the production-ready website.
2.  **Deploy**:
    - Go to [Netlify.com](https://www.netlify.com) and sign up.
    - Drag and drop the `dist` folder from your file explorer onto the Netlify dashboard.
    - **Result**: You will get a link like `https://elika-filin-cv.netlify.app`.

## Option 3: Surge (Fastest, Temporary-ish)
**Best for:** Getting a link RIGHT NOW in 30 seconds.

1.  Run this command in your terminal:
    ```bash
    npx surge dist
    ```
2.  Create an account (email/password) when prompted.
3.  **Result**: It will give you a link immediately (e.g., `https://elika-cv.surge.sh`).
