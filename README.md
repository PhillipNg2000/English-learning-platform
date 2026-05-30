# 🎓 English Learning Platform

> A comprehensive, full-stack E-Learning platform designed to help students master English through interactive features, live classes, AI tutoring, and rich study materials.

![English Learning Platform Banner](https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=1200&h=400)

## ✨ Key Features

- **🤖 AI English Tutor**: A smart chatbot powered by Google Gemini 2.5 Flash, capable of correcting grammar, explaining vocabulary, and acting as a personal 24/7 English tutor.
- **📹 Live Classes**: Real-time video conferencing using WebRTC/ZegoCloud, allowing teachers and students to interact face-to-face seamlessly.
- **📚 Resource Library**: Multi-file document sharing system (PDF, Word, etc.) allowing admins to upload and categorize study materials, exercises, and mock tests.
- **📖 Dictionary & Flashcards**: Built-in dictionary integration and interactive flashcards for active vocabulary memorization.
- **🎓 Course Management**: Students can enroll in courses, track progress, and access structured learning paths.
- **🔒 Secure Authentication**: Robust JWT-based authentication system with Role-Based Access Control (Admin/Teacher vs Student).

## 🛠️ Technology Stack

**Frontend:**
- React (Vite)
- TypeScript
- TailwindCSS (Premium UI/UX, Glassmorphism, Micro-animations)
- React Router DOM
- Axios

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose
- JSON Web Token (JWT) & bcryptjs
- Multer (File Uploads)
- Google Generative AI SDK (@google/generative-ai)

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account (or local MongoDB)
- Google AI Studio API Key

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/PhillipNg2000/English-learning-platform.git
cd English-learning-platform
```

**2. Setup Backend**
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory and add the following variables:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
GEMINI_API_KEY=your_google_gemini_api_key
```
Start the backend server:
```bash
npm run dev
```

**3. Setup Frontend**
Open a new terminal window:
```bash
cd client
npm install
```
Start the frontend development server:
```bash
npm run dev
```

## 🌐 Application Structure
- `/client`: Frontend React application.
- `/server`: Backend Node.js/Express application.
- `/server/uploads`: Local storage for uploaded library resources.

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!

## 📝 License
This project is [MIT](https://choosealicense.com/licenses/mit/) licensed.
