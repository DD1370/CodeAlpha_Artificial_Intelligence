# 🤖 DoubtBot – VEC Student Help Desk

**Your Campus. Your Questions. Our Answers.**

DoubtBot is an AI-powered FAQ chatbot designed to help students find answers to common college-related questions. It uses Natural Language Processing (NLP) and machine learning techniques to identify the most relevant answers from a predefined FAQ dataset.

## 🎯 Project Objective

To develop an interactive chatbot that helps students access information about admissions, academics, fees, facilities, placements and campus life.

## ✨ Features

- Interactive chatbot interface.
- Six FAQ categories:
  - Admissions
  - Academics
  - Fees
  - Facilities
  - Placements
  - Campus Life
- NLP-based text preprocessing.
- TF-IDF vectorization.
- Cosine similarity for FAQ matching.
- Alternative questions for better matching.
- Similarity threshold for rejecting unrelated questions.
- Fallback response when no suitable answer is found.
- Animated typing indicator.
- Responsive neon-themed user interface.

## 🛠️ Technologies Used

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, Flask |
| NLP | NLTK |
| Machine Learning | Scikit-learn |
| FAQ Storage | JSON |
| Version Control | Git and GitHub |

## 🧠 How It Works

1. The student enters a question in the chatbot.
2. JavaScript sends the question to the Flask backend.
3. NLTK preprocesses the text using lowercasing, punctuation removal, tokenization, stopword removal and stemming.
4. TF-IDF converts the FAQ questions and student question into numerical vectors.
5. Cosine similarity compares the question vectors.
6. The chatbot retrieves the answer associated with the best matching FAQ.
7. If the highest similarity score is below 0.50, DoubtBot displays a fallback response.

## 📁 Project Structure

```text
DoubtBot/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── assets/
│       └── avatars/
│
├── backend/
│   ├── app.py
│   ├── preprocessing.py
│   ├── faq_matcher.py
│   ├── download_nltk.py
│   ├── requirements.txt
│   ├── data/
│   │   └── faqs.json
│   └── venv/
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone [YOUR_GITHUB_REPOSITORY_URL](https://github.com/DD1370/CodeAlpha_Artificial_Intelligence/tree/main/Task2_Chatbot_for_FAQs)
```

### 2. Navigate to the backend folder

```bash
cd DoubtBot/backend
```

### 3. Create a virtual environment

```bash
python -m venv venv
```

### 4. Activate the virtual environment

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

### 6. Download NLTK resources

```bash
python download_nltk.py
```

### 7. Start the Flask backend

```bash
python app.py
```

The backend will run at:

`http://127.0.0.1:5000/`

### 8. Run the frontend

Open the `frontend/index.html` file using the VS Code Live Server extension.

The chatbot will be available through your local frontend server.

## 📌 Project Status

The core chatbot functionality and frontend-backend integration have been implemented and tested locally.

## 👩‍💻 Developer

Developed as part of an Artificial Intelligence internship project.

---

**DoubtBot – Your Campus. Your Questions. Our Answers.**
