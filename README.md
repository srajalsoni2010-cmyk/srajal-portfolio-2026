# Srajal Soni — Full-Stack Engineering Portfolio

A minimal, editorial-style full-stack portfolio built with **React.js**, **Tailwind CSS**, **Node.js**, **Express.js**, **MongoDB**, and **Nodemailer**. Designed around a pure black/charcoal and warm ivory palette with subtle champagne accents, an animated technical blueprint backdrop, an animated hero bio code block, and a real server-backed contact pipeline.

---

## Project Structure

```text
├── .env.example                 # Template for backend & Gmail SMTP environment variables
├── package.json                 # Root helper scripts
├── client/                      # React + Vite + Tailwind CSS frontend
│   ├── index.html               # SEO, Open Graph metadata, Google Fonts
│   ├── public/assets/           # Drop real photo, screenshots, resume PDF & certificate here
│   └── src/
│       ├── data/
│       │   └── portfolioConfig.js   # Single source of truth for all editable content
│       ├── components/          # Modular UI sections, animated code bio, diagram, cursor
│       └── pages/               # HomePage, ProjectDetailPage, ResumePage, NotFoundPage
└── server/                      # Node.js + Express 5 + Mongoose + Nodemailer API
    ├── .env.example
    └── src/
        ├── config/db.js         # MongoDB connection
        ├── middleware/          # Express rate limiter
        ├── models/              # ContactMessage Mongoose schema
        ├── routes/              # /api/contact and /api/health
        ├── services/            # Nodemailer SMTP email delivery
        └── utils/               # Input sanitization & honeypot validation
```

---

## 1. Installation & Running Locally

### Prerequisites
- **Node.js** (v18+ recommended; tested on v26.14.0)
- **npm**
- **MongoDB** (local MongoDB or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)
- **Gmail Account** with 2-Step Verification enabled (for phone/inbox email alerts)

### Install Dependencies
From the project root:
```bash
npm run install:all
```
Or separately:
```bash
npm install --prefix client
npm install --prefix server
```

### Configure Environment Variables
Copy `.env.example` to `server/.env`:
```bash
copy .env.example server\.env
```
Edit `server/.env`:
```env
PORT=5000
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173

MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/portfolio?retryWrites=true&w=majority

SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your.email@gmail.com
SMTP_PASS=your-16-char-app-password

CONTACT_RECEIVER_EMAIL=your.email@gmail.com
SMTP_FROM_NAME=Srajal Soni Portfolio
```

### Run Development Servers
Open two terminals in the project root:
```bash
# Terminal 1: Start Express API (port 5000)
npm run dev:server

# Terminal 2: Start Vite React dev server (port 5173, proxies /api to :5000)
npm run dev:client
```
Open `http://localhost:5173` in your browser.

### Build & Run Production Mode
```bash
npm run build
NODE_ENV=production npm start
```
In production (`NODE_ENV=production`), the Express server serves both `/api/*` and the built React app from `client/dist/`.

---

## 2. Connecting Gmail to Receive Contact Alerts on Your Phone

To receive every portfolio contact form submission directly on your phone's Gmail app:

1. Open your Google Account settings: **Security** → enable **2-Step Verification**.
2. Visit [Google App Passwords](https://myaccount.google.com/apppasswords).
3. Create an App Password named `Portfolio Contact Form` and copy the 16-character password (remove spaces if any).
4. In `server/.env`, set:
   - `SMTP_USER` = your Gmail address
   - `SMTP_PASS` = the 16-character Google App Password
   - `CONTACT_RECEIVER_EMAIL` = your Gmail address
5. Ensure notifications are enabled in the **Gmail app** on your phone. Every valid form submission will now arrive immediately in your Gmail inbox with `Reply-To` set to the sender's email.

---

## 3. Updating Portfolio Content & Assets

All text, links, status badges, skills, internships, achievements, and asset paths live in one file:
`client/src/data/portfolioConfig.js`

### Assets to Add
- **Profile Photo**: `client/public/assets/images/profile-photo.jpg`
- **Resume PDF**: `client/public/assets/resume/Srajal_Soni_Resume.pdf`
- **InternCircle Certificate**: `client/public/assets/certificates/interncircle-certificate.pdf` (if using `.png` or `.jpg`, update `filePath` and set `fileType: 'image'` in `portfolioConfig.js`)
- **Project Screenshots**: Place inside `client/public/assets/images/projects/` and add `{ src, alt, caption }` items to the project's `screenshots` array in `portfolioConfig.js`
- **Contact Email**: Set `contact.email` in `client/src/data/portfolioConfig.js` to the exact email from your resume.
- **Draft Projects**: `CodeSync Editor` and `To-Do List` are stored in `portfolioConfig.js` with `isDraft: true`. Once you have verified details, update their fields and change `isDraft: false` to publish them.

---

## 4. Deployment Guide

### Option A: Single-Service Node Host (Render / Railway / VPS)
1. Push the repository to GitHub (never commit `server/.env`).
2. Build command: `npm run install:all && npm run build`
3. Start command: `npm start`
4. Set environment variables in the host dashboard:
   - `NODE_ENV=production`
   - `PORT=5000` (or platform default)
   - `CLIENT_ORIGIN=https://your-deployed-domain.com`
   - `MONGODB_URI=...`
   - `SMTP_HOST=smtp.gmail.com`
   - `SMTP_PORT=465`
   - `SMTP_SECURE=true`
   - `SMTP_USER=...`
   - `SMTP_PASS=...`
   - `CONTACT_RECEIVER_EMAIL=...`

### Option B: Split Deployment (Frontend on Vercel, Backend on Render/Railway)
1. Deploy `client/` as a Vite project on Vercel (add `vercel.json` rewrite or `VITE_API_URL` if pointing to an external backend URL; by default `/api/*` targets the same origin).
2. Deploy `server/` to Render or Railway and set `CLIENT_ORIGIN` to your Vercel URL.

---

## 5. Manual Verification & Pending Items Checklist

Because credentials and personal files were not present in the workspace, please complete these steps before going live:

1. **Email & Gmail App Password**: Add real `SMTP_USER`, `SMTP_PASS`, and `CONTACT_RECEIVER_EMAIL` in `server/.env` and test submitting the contact form.
2. **MongoDB Connection**: Add a valid `MONGODB_URI` in `server/.env` and confirm `databaseConnected: true` at `GET /api/health`.
3. **Resume Email Address**: Add your exact resume email to `contact.email` in `client/src/data/portfolioConfig.js`.
4. **Upload Real Files**:
   - `client/public/assets/resume/Srajal_Soni_Resume.pdf`
   - `client/public/assets/images/profile-photo.jpg`
   - `client/public/assets/certificates/interncircle-certificate.pdf`
5. **Skill India & Draft Projects**: Sync any additional Skill India bullet points from your resume, and update `CampusStay`, `CodeSync Editor`, and `To-Do List` in `portfolioConfig.js` as details are finalized.
