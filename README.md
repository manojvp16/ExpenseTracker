# Expense Tracker [Website Live Link](https://mvpexpensetracker.netlify.app/)

[![Netlify](https://img.shields.io/badge/Deployed%20on-Netlify-green?logo=netlify)](https://your-app-name.netlify.app) [![Firebase](https://img.shields.io/badge/Backend-Firebase-orange?logo=firebase)](https://firebase.google.com/)

A modern, real-time expense tracking web app built with React, Vite, Tailwind CSS, and Firebase. Users can log in, track income/expenses by category, set budgets, view interactive charts, and export data to CSV. Features dark mode and mobile responsiveness.

<img width="1904" height="970" alt="Screenshot 2025-10-27 005025" src="https://github.com/user-attachments/assets/8a1944a9-a244-42f8-b1eb-b7a7cf275b91" />

## Features
- **Authentication**: Secure email/password login/register with Firebase Auth.
- **Transaction Tracking**: Add income/expenses with categories, descriptions, and dates.
- **Budget Management**: Set monthly limits per category with real-time alerts for overspending.
- **Real-Time Dashboard**: Live summaries (balance, totals) and charts (bar/pie) updating via Firestore.
- **Search & Filter**: Transaction history with search, type filter, and CSV export.
- **Dark Mode**: Toggleable theme with localStorage persistence.
- **Responsive Design**: Works on desktop/mobile.
- **Suggestions**: Dynamic tips when expenses exceed income (e.g., "Review Food spending").

## Tech Stack
- **Frontend**: React 18 + Vite (fast builds) + Tailwind CSS (styling).
- **Backend**: Firebase (Auth for users, Firestore for real-time data).
- **Charts**: Chart.js + react-chartjs-2.
- **Icons**: Lucide React.
- **Routing**: React Router DOM.
- **Utils**: date-fns (dates), localStorage (theme).
- **Deployment**: Netlify (static hosting).

## Prerequisites
- Node.js 18+ and npm/yarn.
- Firebase project (free tier) with Auth (Email/Password) and Firestore enabled.

## Setup & Installation
1. **Clone the Repo**:
   ```
   git clone https://github.com/yourusername/expense-tracker.git
   cd expense-tracker
   ```

2. **Install Dependencies**:
   ```
   npm install
   ```

3. **Firebase Setup**:
   - Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com).
   - Enable **Authentication** > Sign-in method > Email/Password.
   - Enable **Firestore Database** > Start in test mode (secure rules later).
   - Copy `firebaseConfig` from Project Settings > Your apps > Web app.
   - Create `.env` (add to `.gitignore`):
     ```
     VITE_FIREBASE_API_KEY=your-api-key
     VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
     VITE_FIREBASE_PROJECT_ID=your-project-id
     VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
     VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
     VITE_FIREBASE_APP_ID=your-app-id
     ```
   - Update `src/config/firebase.js` to use `import.meta.env.VITE_*`.

4. **Firestore Rules** (Secure After Testing):
   In Firebase Console > Firestore > Rules:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{userId}/{document=**} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
       }
     }
   }
   ```

5. **Run Locally**:
   ```
   npm run dev
   ```
   - Visit `http://localhost:5173`.
   - Register/login > Add transactions > Test real-time charts.

6. **Build for Production**:
   ```
   npm run build
   ```
   - Outputs to `dist/` – serve with `npx serve dist`.

## Deployment
- **Netlify** (Recommended – Free, Auto-Deploys):
  1. Push to GitHub.
  2. Connect repo in Netlify > New site from Git.
  3. Build command: `npm run build`.
  4. Publish directory: `dist`.
  5. Add env vars (VITE_FIREBASE_*) in Site settings > Environment variables.
  6. Deploy – Auto-builds on pushes.

- **Other Options**: Vercel, Firebase Hosting (`firebase deploy` after init).

## Usage
- **Login/Register**: Secure auth with email/password.
- **Dashboard**: View summaries, add income/expenses, set budgets.
- **Charts**: Real-time bar (income vs expenses) and pie (category breakdown).
- **Alerts**: Banner if over budget/spending > income with tips.
- **Export**: CSV download of filtered transactions.

## Project Structure
```
expense-tracker/
├── public/              # Static assets
├── src/
│   ├── components/      # UI components (Navbar, Forms, Charts)
│   ├── config/          # Firebase config
│   ├── hooks/           # Custom hooks (useAuth)
│   ├── pages/           # Routes (Login, Register, Dashboard)
│   ├── services/        # Firestore utils
│   ├── utils/           # Helpers (exportCSV)
│   ├── App.jsx          # Router
│   └── main.jsx         # Entry + Firebase init
├── .env                 # Firebase vars (gitignore)
├── package.json         # Deps
└── vite.config.js       # Vite config
```

## Contributing
1. Fork the repo.
2. Create branch: `git checkout -b feature-branch`.
3. Commit: `git commit -m "Add feature"`.
4. Push: `git push origin feature-branch`.
5. Open PR – I'll review!

Issues? Open a ticket. Pull requests welcome for bugs/features.

## License
MIT License – See [LICENSE](LICENSE) file.

## Acknowledgments
- Firebase for backend.
- Tailwind CSS for styling.
- Chart.js for visualizations.
- Lucide for icons.

---

⭐ Star this repo if helpful! Questions? [Open an issue](https://github.com/manojvp16/expense-tracker/issues). 

Built with ❤️ by [mvp]((https://github.com/manojvp16)).
