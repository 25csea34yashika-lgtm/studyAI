# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
# 🎓 StudyAI – AI Student Study Assistant

StudyAI is an AI-powered student study assistant designed to make learning easier, smarter, and more effective.

It helps students understand topics, summarize PDF notes, generate quizzes, and organize their study schedules in one place.

## ✨ Features

- 🤖 **AI Assistant:** Ask questions and get AI-generated answers.
- 📄 **PDF Notes Summarizer:** Upload PDF notes and generate summaries.
- 📝 **Quiz Generator:** Generate multiple-choice questions and test your knowledge.
- 📅 **Study Planner:** Add, complete, and manage study tasks.
- 📊 **My Progress:** Track your learning activities.
- 🎨 **User-Friendly Dashboard:** Simple and organized interface.

## 🛠️ Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- Vite

**Backend**
- Node.js
- Express.js
- Gemini API
- Multer
- PDF Parse

## 📂 Project Structure

```text
studyAI/
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## 🚀 How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/25csea34yashika-lgtm/studyAI.git
```

### 2. Start the Backend

```bash
cd studyAI/backend
npm install
```

Create a `.env` file inside the backend folder and add your Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

Start the backend:

```bash
node server.js
```

### 3. Start the Frontend

Open another terminal:

```bash
cd studyAI/frontend
npm install
npm run dev
```

Open the local URL displayed in your terminal.

## 🎯 Project Objective

The main objective of StudyAI is to provide students with an intelligent learning platform that combines AI assistance, note summarization, quiz generation, and study planning.

## 👩‍💻 Developed By

**Yashika**

GitHub: [25csea34yashika-lgtm](https://github.com/25csea34yashika-lgtm)

---

⭐ If you find this project useful, consider giving it a star!
