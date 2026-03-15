# DSA Tracker 🚀

A full-stack web application designed to help developers bridge the gap between "solving" a problem and "mastering" it. By leveraging **Spaced Repetition Systems (SRS)**, it ensures you don't just solve problems once, but retain the underlying patterns for the long term.

> **The Problem:** Developers solve hundreds of DSA problems but forget the core logic within weeks because they lack a structured revision system.
> **The Solution:** DSA Tracker automates your revision schedule, tracks your streaks, and identifies your weakest patterns.

---

## ✨ Features

### 🧠 Intelligent Revision (SRS)

Never wonder what to practice next. Our algorithm schedules reviews based on scientifically proven intervals:

* **Schedule:** 1 → 3 → 7 → 14 → 30 days.
* **Smart Dashboard:** Automatically populates "Due Today" tasks every morning.

### 📊 Pattern Analytics

* **Weak Pattern Detection:** Automatically identifies topics (e.g., Dynamic Programming, Sliding Window) where you have the lowest success rate.
* **Streak Tracking:** Visual representation of your daily consistency.
* **Difficulty Distribution:** Real-time breakdown of Easy, Medium, and Hard problems.

### ⚡ Seamless Workflow

* **LeetCode Integration:** Link your username to sync problem counts.
* **Daily Planner:** A curated practice plan including new problems and pending reviews.
* **Rich Notes System:** Attach key insights, time complexities, and "Aha!" moments to every problem for quick review.

---

## 🛠️ Tech Stack

| **Layer** | **Technology** |
| --- | --- |
| **Backend** | Node.js, Express.js, REST API Architecture |
| **Database** | MongoDB (Mongoose ODM) |
| **Authentication** | JWT (JSON Web Tokens), Bcrypt.js |

---

## 📂 Project Structure (Backend)

The backend follows a modular **Controller-Service-Route** architecture:

```text
src/
├── controllers/    # Business logic for each resource
├── routes/         # API endpoint definitions
├── models/         # MongoDB/Mongoose schemas (User, Problem)
├── middleware/     # Auth guards and error handling
├── utils/          # Revision schedulers and streak logic
├── config/             # Database connection configuration
├── app.js          # Express app setup
└── server.js       # Server entry point

```

---

## 🚀 Getting Started

### Prerequisites

* MongoDB Atlas account or local MongoDB instance

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/Ordinary-Boy20/dsa-tracker-backend.git
cd dsa-tracker-backend

```


2. **Install dependencies:**
```bash
npm install

```


3. **Configure Environment Variables:**
Create a `.env` file in the root directory and add the following:
```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key

```


4. **Run the application:**
```bash
# For development (with nodemon)
npm run dev

# For production
npm start

```



---

## 🛰️ API Endpoints

### Auth

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Create a new account |
| `POST` | `/api/auth/login` | Login and receive JWT |

### Problems & Analytics

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/problems` | Fetch all tracked problems |
| `POST` | `/api/problems` | Log a new solved problem |
| `PATCH` | `/api/problems/:id/solve` | Update solve status and trigger SRS |
| `GET` | `/api/problems/revision` | Get list of problems due for review |
| `GET` | `/api/analytics/weak-patterns` | Get AI-driven pattern insights |

---

## 👤 Author

**Ankit Kumar**

* Electrical Engineering Student & Aspiring Software Engineer
* [LinkedIn](https://www.linkedin.com/in/ankit-kumar-3554aa345/) 

---

## 🔮 Future Roadmap

* [ ] **AI Pattern Coach:** Integration with LLMs for pattern explanations.
* [ ] **GitHub-Style Heatmap:** Visual activity tracking.
* [ ] **Chrome Extension:** One-click problem logging directly from LeetCode.

