# StudySync AI

An AI-powered study assistant that helps students learn smarter by turning study materials into **summaries, quizzes, flashcards, and interactive AI conversations**.

## ✨ Features

* 🔐 **Authentication** — User registration, login, JWT authentication, profile management, and secure password hashing
* 📄 **Study Materials** — Upload PDF, DOCX, and PPTX files with AI-powered summaries
* 🧠 **AI Study Tools** — Generate quizzes, flashcards, explanations, and material-based learning content
* 💬 **AI Study Assistant** — Topic-based conversations, chat history, follow-up questions, and conversation context
* 📊 **Dashboard** — Study activity, uploaded materials, quiz and flashcard activity, and exam readiness
* 🎨 **Modern UI** — Dark theme, responsive design, glassmorphism-style components, and organized navigation

## 🔐 Password Reset & Recovery

One of the key features of StudySync AI is its **complete email-based password recovery system**.

* Users can request a password reset using their registered email.
* The backend generates a secure, time-limited reset token and sends the reset link through **Nodemailer**.
* Users can open the link, create a new password, and securely regain access to their account.

## 🖥️ Screenshots

### 🌐 Landing Page

![Landing Page](screenshots/landing%20page/Screenshot%202026-08-15%20091231.png)

### 🔐 Login & Password Recovery

![Login](screenshots/login%20with%20password%20reset%20link%20in%20email/Screenshot%202026-08-15%20090652.png)

![Password Reset Email](screenshots/login%20with%20password%20reset%20link%20in%20email/Screenshot%202026-08-15%20091649.png)


![Reset Password](screenshots/login%20with%20password%20reset%20link%20in%20email/Screenshot%202026-08-15%20074454.png)

### 📊 Dashboard

![Dashboard](screenshots/dashboard/Screenshot%202026-08-15%20074232.png)

![Dashboard Analytics](screenshots/dashboard/Screenshot%202026-08-15%20074433.png)

### 📤 Upload & AI Summary

![Upload and Summary](screenshots/upload%20and%20summary/Screenshot%202026-08-15%20090813.png)

### 🧠 Quiz

![Quiz](screenshots/quiz/Screenshot%202026-08-15%20091335.png)

### 🗂️ Flashcards

![Flashcards](screenshots/flashcard/Screenshot%202026-08-15%20091403.png)

### 💬 AI Study Assistant

![AI Chat](screenshots/ai%20chat/Screenshot%202026-08-15%20091444.png)

![AI Chat Conversation](screenshots/ai%20chat/Screenshot%202026-08-15%20091511.png)

![AI Chat History](screenshots/ai%20chat/Screenshot%202026-08-15%20091527.png)

## 🛠️ Tech Stack

### Frontend

Next.js • React • TypeScript • Tailwind CSS • Axios • Lucide React

### Backend

Node.js • Express.js • MongoDB • Mongoose • JWT • bcryptjs • Nodemailer • Multer

### AI & File Processing

Groq API • PDF • DOCX • PPTX

## 🏗️ Architecture

```text
                 ┌─────────────────────┐
                 │    StudySync AI     │
                 │    Next.js Client   │
                 └──────────┬──────────┘
                            │
                       REST API
                            │
                            ▼
                 ┌─────────────────────┐
                 │   Express Server    │
                 │       Node.js       │
                 └──────────┬──────────┘
                            │
              ┌─────────────┼─────────────┐
              ▼             ▼             ▼
         ┌─────────┐   ┌─────────┐   ┌──────────┐
         │ MongoDB │   │ Groq AI │   │Nodemailer│
         └─────────┘   └─────────┘   └──────────┘
```

## ⚙️ Requirements

Before running StudySync AI, install:

* Node.js & npm
* Git
* MongoDB
* Groq API key
* Gmail App Password

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/harshithar9353-ai/aistudy.git
cd aistudy
```

### 2. Backend Setup

```bash
cd server
npm install
npm start
```

Create `server/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES=7d
GROQ_API_KEY=your_groq_api_key
EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password
CLIENT_URL=http://localhost:3000
```

Backend runs on:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Create `client/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Frontend runs on:

`http://localhost:3000`

## 🔑 Environment Variables

Keep all private values in `.env` and `.env.local`.

Never commit:

* MongoDB credentials
* JWT secrets
* Groq API keys
* Email passwords

## 🗄️ Database & AI

**MongoDB** stores users, study materials, conversations, quizzes, and flashcards.

**Groq AI** powers study explanations, quiz generation, flashcards, AI conversations, and material-based learning assistance.

**Nodemailer** handles password-reset emails.

## 💬 AI Chat

Each conversation has its own chat history and context, allowing follow-up questions to remain connected to the current topic without mixing different conversations.

## 📌 Future Improvements

* Voice-based AI conversations
* Advanced learning analytics
* Spaced-repetition flashcards
* Study reminders
* Additional AI models
* Social learning features
* Real-time collaboration
* Production deployment

## 👨‍💻 Author

**Harshitha**

*StudySync AI — AI-powered learning assistant.*

⭐ If you find this project useful, consider giving the repository a star.

