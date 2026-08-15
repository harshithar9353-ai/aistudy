\# StudySync AI



An AI-powered study assistant that helps students learn smarter by turning their study materials into summaries, quizzes, flashcards, and interactive AI conversations.



\---



\## 📚 About the Project



\*\*StudySync AI\*\* is a full-stack AI-powered learning platform designed to make studying easier and more interactive.



Users can upload their study materials and use AI to understand, revise, and practice the content. The platform also provides a dedicated AI study assistant that can maintain separate conversations and remember recent messages within each chat.



The application supports user authentication, password recovery, material management, AI-generated study resources, and chat history.



\---



\## ✨ Features



\### 🔐 Authentication

\- User registration

\- User login

\- JWT-based authentication

\- Secure password hashing with bcrypt

\- Forgot password functionality

\- Email password reset link

\- Password update

\- Profile update



\### 📄 Study Materials

\- Upload study materials

\- Support for PDF, DOCX, and PPTX files

\- Extract text from uploaded materials

\- AI-powered summaries

\- View uploaded materials

\- Search study materials

\- Delete study materials



\### 🧠 AI Study Tools

\- AI-generated quizzes

\- Multiple-choice questions

\- Quiz difficulty selection

\- AI-generated flashcards

\- AI-powered explanations

\- Material-based learning



\### 💬 AI Study Assistant

\- Ask educational questions

\- Get explanations from AI

\- Ask follow-up questions

\- Separate conversations for different topics

\- Chat history

\- Load previous conversations

\- Clear conversations

\- Delete conversations

\- Recent conversation context is used so follow-up questions remain connected to the current topic



\### 📊 Dashboard

\- Uploaded materials count

\- Quiz activity

\- Flashcard activity

\- Exam readiness indicator

\- Recent uploads

\- Material search



\### 🎨 User Interface

\- Modern dark-themed interface

\- Responsive design

\- Glassmorphism-style components

\- Interactive dashboard

\- Organized navigation

\- Mobile-friendly layout



\---



\## 🖥️ Screenshots



\### 🌐 Landing Page



!\[Landing Page](screenshots/landing%20page/Screenshot%202026-08-15%20091231.png)



\---



\### 🔐 Login \& Password Reset



!\[Login](screenshots/login%20with%20password%20reset%20link%20in%20email/Screenshot%202026-08-15%20074454.png)



!\[Password Reset](screenshots/login%20with%20password%20reset%20link%20in%20email/Screenshot%202026-08-15%20090652.png)



!\[Reset Password](screenshots/login%20with%20password%20reset%20link%20in%20email/Screenshot%202026-08-15%20091649.png)



\---



\### 📊 Dashboard



!\[Dashboard](screenshots/dashboard/Screenshot%202026-08-15%20074232.png)



!\[Dashboard Analytics](screenshots/dashboard/Screenshot%202026-08-15%20074433.png)



\---



\### 📤 Upload \& AI Summary



!\[Upload and Summary](screenshots/upload%20and%20summary/Screenshot%202026-08-15%20090813.png)



\---



\### 🧠 Quiz



!\[Quiz](screenshots/quiz/Screenshot%202026-08-15%20091335.png)



\---



\### 🗂️ Flashcards



!\[Flashcards](screenshots/flashcard/Screenshot%202026-08-15%20091403.png)



\---



\### 💬 AI Study Assistant



!\[AI Chat](screenshots/ai%20chat/Screenshot%202026-08-15%20091444.png)



!\[AI Chat Conversation](screenshots/ai%20chat/Screenshot%202026-08-15%20091511.png)



!\[AI Chat History](screenshots/ai%20chat/Screenshot%202026-08-15%20091527.png)

\## 🛠️ Technologies Used



\### Frontend



\- Next.js

\- React

\- TypeScript

\- Tailwind CSS

\- Axios

\- Lucide React



\### Backend



\- Node.js

\- Express.js

\- MongoDB

\- Mongoose

\- JWT

\- bcryptjs

\- Nodemailer

\- Multer



\### Artificial Intelligence



\- Groq API

\- Groq LLM models



\### File Processing



\- PDF processing

\- DOCX processing

\- PPTX processing



\---



\## 🏗️ Project Architecture



```text

&#x20;                   ┌─────────────────────┐

&#x20;                   │   StudySync AI      │

&#x20;                   │    Next.js Client   │

&#x20;                   └──────────┬──────────┘

&#x20;                              │

&#x20;                              │ HTTP / REST API

&#x20;                              ▼

&#x20;                   ┌─────────────────────┐

&#x20;                   │   Express Server    │

&#x20;                   │     Node.js         │

&#x20;                   └──────────┬──────────┘

&#x20;                              │

&#x20;             ┌────────────────┼────────────────┐

&#x20;             │                │                │

&#x20;             ▼                ▼                ▼

&#x20;       ┌───────────┐    ┌───────────┐   ┌────────────┐

&#x20;       │  MongoDB  │    │  Groq AI  │   │ Nodemailer │

&#x20;       │  Database │    │    API    │   │   Gmail    │

&#x20;       └───────────┘    └───────────┘   └────────────┘

aistudy/

│

├── client/

│   ├── app/

│   │   ├── chat/

│   │   ├── dashboard/

│   │   ├── features/

│   │   ├── flashcards/

│   │   ├── forgot-password/

│   │   ├── login/

│   │   ├── materials/

│   │   ├── quizzes/

│   │   ├── reset-password/

│   │   ├── settings/

│   │   ├── signup/

│   │   └── upload/

│   │

│   ├── components/

│   ├── context/

│   ├── lib/

│   ├── public/

│   ├── package.json

│   └── ...

│

├── server/

│   ├── controllers/

│   ├── middleware/

│   ├── models/

│   ├── routes/

│   ├── services/

│   ├── package.json

│   └── server.js

│

├── screenshots/

│   ├── Login Page/

│   ├── Dashboard/

│   ├── Upload Page/

│   ├── Quiz Page/

│   ├── Flashcards Page/

│   ├── AI Chat/

│   └── ...

│

├── .gitignore

└── README.md

⚙️ Requirements



Before running the project, install the following:



Node.js

npm

Git

MongoDB

A Groq API key

A Gmail account with an App Password for password-reset emails

🚀 Installation

1\. Clone the repository

git clone https://github.com/harshithar9353-ai/aistudy.git



Move into the project:



cd aistudy

🎨 Frontend Setup



Open a terminal:



cd client



Install dependencies:



npm install



Create a .env.local file inside the client folder.



Example:



NEXT\_PUBLIC\_API\_URL=http://localhost:5000/api



Start the frontend:



npm run dev



The frontend will normally run at:



http://localhost:3000

🖥️ Backend Setup



Open another terminal.



From the project root:



cd server



Install dependencies:



npm install



Create a .env file inside the server folder.



Example:



PORT=5000





MONGO\_URI=your\_mongodb\_connection\_string





JWT\_SECRET=your\_jwt\_secret

JWT\_EXPIRES=7d





GROQ\_API\_KEY=your\_groq\_api\_key





EMAIL\_USER=your\_gmail\_address

EMAIL\_PASS=your\_gmail\_app\_password





CLIENT\_URL=http://localhost:3000



Start the backend:



npm start



The backend will normally run at:



http://localhost:5000

🔑 Environment Variables



The following values are private:



MONGO\_URI

JWT\_SECRET

GROQ\_API\_KEY

EMAIL\_USER

EMAIL\_PASS



Create your own .env and .env.local files locally.





🗄️ MongoDB



StudySync AI uses MongoDB to store application data such as:



Users

Study materials

Chat conversations

Messages

Quizzes

Flashcards



You can use a local MongoDB installation or a MongoDB cloud database.



🤖 Groq AI



The application uses the Groq API to provide AI-powered functionality.



The AI is used for:



Study explanations

Quiz generation

Flashcard generation

AI study conversations

Material-based learning assistance



You need to create your own Groq API key and place it in:



GROQ\_API\_KEY=your\_groq\_api\_key

📧 Password Reset



StudySync AI includes an email-based password reset system.



When a user requests a password reset:



The user enters their email address.

The backend generates a secure reset token.

The reset token expires after a limited period.

Nodemailer sends a password reset email.

The user opens the reset link.

The user creates a new password.



For Gmail, use a Gmail App Password instead of your normal Gmail password.



💬 Chat Context



The AI assistant stores conversations separately.



Each chat has its own:



Chat ID

Messages

Topic

History



This prevents conversations about different subjects from being mixed together.



Recent messages from the current conversation are used as context for follow-up questions.



For example:



User:

What is arithmetic progression?





AI:

Explanation of arithmetic progression...





User:

Give me two simple problems.





AI:

Two arithmetic progression problems.



A new conversation starts with its own independent context.



🔒 Security



The project uses several security practices:



Password hashing with bcrypt

JWT authentication

Protected API routes

User-specific database queries

Environment variables for secrets

Password reset token expiration

Authentication middleware

Important





🧪 Running the Project Locally



You need two terminals.



Terminal 1 — Backend

cd server

npm install

npm start

Terminal 2 — Frontend

cd client

npm install

npm run dev



Then open:



http://localhost:3000

📌 Future Improvements



Possible future improvements include:



Voice-based AI conversations

Advanced learning analytics

Spaced-repetition flashcards

Study reminders

More AI models

Social learning features

Real-time collaboration

Improved mobile experience

Deployment with production databases and hosting

👨‍💻 Author



Harshitha



StudySync AI — AI-powered learning assistant.



⭐ Support



If you find this project useful, consider giving the repository a ⭐ on GitHub.

