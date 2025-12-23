
# Puzzle & Aptitude Quiz Battle

Welcome to the ultimate Puzzle & Aptitude Quiz Battle application! This is a full-stack, real-time quiz game built with a modern tech stack, designed for performance, scalability, and an engaging user experience. The backend logic and AI-powered question generation are mocked to allow for a seamless development experience without live API keys.

## Features

- **Real-time Multiplayer:** Create or join battle rooms and compete live.
- **AI-Generated Questions:** Leverages the Gemini API (mocked) to generate unique questions for different categories.
- **Solo Practice Mode:** Sharpen your skills at your own pace with no timers.
- **Live Leaderboards:** Watch your rank change in real-time during battles.
- **Authentication:** Secure user authentication using Firebase (mocked).
- **Responsive & Animated UI:** Built with Tailwind CSS and Framer Motion for a beautiful experience on any device.

## Tech Stack

- **Frontend:** React, Tailwind CSS, Framer Motion
- **Backend/Services:** Mocked services for Battle, Practice, and Gemini AI.
- **Authentication:** Mocked Firebase Auth.
- **Deployment:** Optimized for Vercel.

---

## Getting Started

Follow these instructions to get the project up and running on your local machine.

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/puzzle-quiz-battle.git
cd puzzle-quiz-battle
```

### 2. Install Dependencies

This project uses `npm`. Run the following command:

```bash
npm install
```

### 3. Firebase Setup (for Production)

While this boilerplate uses a mocked Firebase service, here’s how to set up a real one:

1.  **Create a Firebase Project:**
    - Go to the [Firebase Console](https://console.firebase.google.com/).
    - Click "Add project" and follow the setup steps.

2.  **Create a Web App:**
    - Inside your new project, click the Web icon (`</>`) to create a new web application.
    - Give it a nickname and register the app.

3.  **Get Firebase Config:**
    - After registering, Firebase will provide you with a `firebaseConfig` object. Copy these keys.

4.  **Enable Authentication:**
    - In the Firebase console, go to `Authentication`.
    - Click `Get started`.
    - Under the `Sign-in method` tab, enable the "Email/Password" and "Google" providers.

### 4. Set Up Environment Variables

1.  Rename `.env.local.example` to `.env.local`.
2.  Populate `.env.local` with your Firebase project keys from the previous step. It should look like this:

    ```env
    # Firebase
    NEXT_PUBLIC_FIREBASE_API_KEY="your-api-key"
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your-auth-domain"
    NEXT_PUBLIC_FIREBASE_PROJECT_ID="your-project-id"
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your-storage-bucket"
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your-sender-id"
    NEXT_PUBLIC_FIREBASE_APP_ID="your-app-id"

    # Gemini API
    NEXT_PUBLIC_GEMINI_API_KEY="your-gemini-api-key"
    ```

    **Note:** The application is currently hard-coded to use mocked services. To switch to a live Firebase/Gemini implementation, you will need to modify the service files (`lib/firebase.ts`, `services/geminiService.ts`, `context/AuthContext.tsx`) to use these environment variables.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

---

## Deployment on Vercel

This project is optimized for one-click deployment on Vercel.

1.  **Push to a Git Repository:**
    - Push your cloned and configured project to a GitHub, GitLab, or Bitbucket repository.

2.  **Import Project on Vercel:**
    - Sign up or log in to your [Vercel account](https://vercel.com/).
    - Click `Add New...` -> `Project`.
    - Import the Git repository you just created.

3.  **Configure Environment Variables:**
    - In the Vercel project settings, navigate to the `Environment Variables` section.
    - Add all the variables from your `.env.local` file (e.g., `NEXT_PUBLIC_FIREBASE_API_KEY`).

4.  **Deploy:**
    - Vercel will automatically detect the framework and settings.
    - Click "Deploy". Your site will be live in minutes!

---

## Project Structure

```
/
├── components/       # UI components
│   ├── landing/      # Components for the home page
│   ├── pages/        # Page-level components
│   ├── ui/           # Reusable UI elements (cards, buttons)
│   └── ...           # Other shared components (Header, Footer)
├── context/          # React context providers (AuthContext)
├── lib/              # Library configurations (Firebase)
├── services/         # Business logic and API interactions
└── types.ts          # Shared TypeScript types
```

## Best Practices

- **Error Handling:** All service calls include `try...catch` blocks to handle potential failures gracefully, with user-facing errors displayed in the UI.
- **Loading & Empty States:** Components that fetch data provide clear loading spinners and messages for empty states (e.g., no practice history).
- **Accessibility:** Basic ARIA attributes have been added to forms, buttons, and modals to improve usability for screen reader users.
- **Security:** A `vercel.json` file is included to configure basic security headers for the deployed application.
