# 🤖 AI-Powered FAQ Chatbot

A full-stack, hybrid NLP chatbot designed to handle Frequently Asked Questions with a human-like touch. This project features a clean React frontend and a Node.js backend that utilizes localized tokenization and Jaccard similarity scoring to provide fast, reliable answers without relying strictly on paid third-party APIs.

## ✨ Features

* **Hybrid Intent Matching:** Uses custom NLP tokenization and similarity algorithms to match user queries to the most relevant FAQ.
* **Realistic UI/UX:** Features artificial typing delays, animated typing indicators, and distinct user/bot message bubbles for a natural conversational feel.
* **Feedback Loop:** Built-in thumbs-up/thumbs-down feedback system to evaluate chatbot accuracy.
* **Continuous Improvement:** Automatically logs unanswered questions to a local JSON file (`unanswered.json`) for future training and review.
* **Quick Replies:** Predefined suggestion pills to help guide users to common solutions immediately.

## 🛠️ Tech Stack

**Frontend:**
* React.js (via Vite)
* Tailwind CSS (Styling & Responsive Design)
* Lucide React (Icons)

**Backend:**
* Node.js & Express.js
* CORS
* File System (`fs/promises`) for local database management

## 📂 Project Structure

```text
faq-chatbot-app/
├── backend/
│   ├── data/
│   │   ├── faqs.json          # Knowledge base / Training data
│   │   └── unanswered.json    # Log of unrecognized queries
│   ├── server.js              # Express server and NLP logic
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/        # ChatWindow, MessageBubble, QuickReplies
    │   ├── App.jsx
    │   └── main.jsx
    ├── tailwind.config.js
    └── package.json