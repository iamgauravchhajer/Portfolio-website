<div align="center">

# ✦ Anmol Anuragi — Portfolio Website

**A premium video editor portfolio built to convert visitors into clients.**

[![Instagram](https://img.shields.io/badge/Instagram-@anmol__type-E1306C?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/anmol_type)
[![YouTube](https://img.shields.io/badge/YouTube-@Anmol__type-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@Anmol_type)

</div>

---

## ✨ What's on the Site

| Section | What it does |
|---|---|
| 🎬 **Hero** | Bold headline with Instagram & YouTube CTAs |
| 🎞️ **Video Carousel** | Swipeable showcase of real editing work with audio control |
| ⚙️ **Process** | 3-step breakdown of how the editing service works |
| 💬 **Testimonials** | Stacked client screenshots with a scroll-reveal effect |
| 📬 **Contact Form** | Full inquiry form that saves directly to Firebase |
| ❓ **FAQ** | Animated accordion with common client questions + book a call button |
| 📺 **Releases** | YouTube-style releases page with video thumbnails |
| 🔒 **Admin Panel** | Password-protected dashboard to view all leads & bookings |

---

## 🚀 Running It Locally

**Step 1 — Clone the repo**
```bash
git clone https://github.com/iamgauravchhajer/Portfolio-website.git
cd Portfolio-website
```

**Step 2 — Install dependencies**
```bash
npm install
```

**Step 3 — Set up environment variables**

Create a `.env` file in the root and add your Firebase credentials:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**Step 4 — Start the dev server**
```bash
npm run dev
```

Then open **http://localhost:5173** in your browser. 🎉

---

## 📂 Pages & Routes

| Route | Page |
|---|---|
| `/` | Main portfolio homepage |
| `/releases` | YouTube releases showcase |
| `/login` | Admin login |
| `/master` | 🔒 Admin dashboard (protected) |

---

## 🔒 Admin Dashboard

The `/master` route is protected — only accessible after signing in at `/login` with Firebase credentials.

Once inside, you can view:
- **Contact form submissions** — name, email, mobile, service type, budget & message
- **Appointment bookings** — name & mobile of anyone who booked a call

---

## 🛠️ Built With

- **React** + **Vite** — fast, modern frontend
- **Firebase** — Firestore for form submissions, Auth for the admin panel
- **Vanilla CSS** — all custom styles, no UI library
- **ImageKit & Cloudinary** — optimised video & image delivery

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── VideoCarousel.jsx
│   ├── Process.jsx
│   ├── Testimonials.jsx
│   ├── Contact.jsx
│   ├── FAQ.jsx
│   ├── Footer.jsx
│   ├── Releases.jsx
│   ├── AppointmentModal.jsx
│   ├── admin/
│   │   ├── Login.jsx
│   │   ├── AdminDashboard.jsx
│   │   └── ProtectedRoute.jsx
│   └── common/
│       └── Loader.jsx
├── App.jsx
├── firebase.js
└── index.css
```

---

<div align="center">

Made with 💛 by [Gaurav Chhajer](https://github.com/iamgauravchhajer)

</div>
