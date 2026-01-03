# Contact Management Web App (MERN Stack)

This is a simple Contact Management web application built using the MERN stack.
The application allows users to submit contact details and view them dynamically
in a time-based manner without reloading the page.

The project focuses on demonstrating core MERN stack fundamentals such as
React state management, RESTful APIs, MongoDB integration, and clean UI/UX.

---

## 🚀 Features

### Contact Form
- Fields included:
  - Name (required)
  - Email (valid email format)
  - Phone (required)
  - Message (optional)
- Client-side validation
- Submit button is disabled when the form is invalid
- Success feedback after submission

### Contact Display (Timeline-Based)
- Submitted contacts are fetched dynamically from the backend
- Contacts are displayed in **newest-to-oldest order**
- Timestamp is shown to clearly indicate submission time
- Contacts can be selected from a list (dropdown) without page reload

### Backend APIs
- `POST /api/contacts` – Store contact data
- `GET /api/contacts` – Fetch stored contacts (sorted by time)

### Database
- MongoDB is used for persistent storage
- Contact schema includes timestamps to support timeline functionality

### UI & UX
- Responsive layout
- Clean and professional design
- No page reloads while displaying data
- Clear visual feedback for disabled/enabled submit button

---

## 🛠 Tech Stack

**Frontend**
- React.js
- Tailwind CSS
- Axios
- React Hooks (`useState`, `useEffect`)

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB (Atlas)

---

## 📂 Project Structure
```
contact-timeline/
├── backend/
│ ├── models/
│ ├── routes/
│ ├── server.js
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── App.jsx
│ │ ├── main.jsx
│ │ └── index.css
│ ├── tailwind.config.cjs
│ ├── postcss.config.cjs
│ ├── vite.config.js
│ └── index.html
```
---


## ▶️ How to Run Locally

### Backend
```bash
cd backend
npm install
node server.js
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

---


🎯 Evaluation Criteria Covered

- MERN stack understanding

- REST API structure

- MongoDB schema usage

- Dynamic data rendering without page reload

- Clean UI & UX

- Client-side validation

- Bonus: timeline sorting and user feedback

---

👤 Author

Dani Madhavapuri

---

