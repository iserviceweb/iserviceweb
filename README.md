# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh


```RUN LOCAL ENIORNMENT: npm run dev```

## iServiceWeb AI assistant

The site-wide assistant answers only from the iServiceWeb services, pricing,
and policy information included in `netlify/functions/chat.mjs`. It allows up
to 3 questions per browser per day and 10 total questions per day, resetting at
midnight Pacific time. It links visitors to the FAQ and Contact pages when a
limit is reached or the answer is not available.

The assistant runs through a Netlify Function and stores daily usage counters
in Firestore. Before deploying:

1. Create a Gemini API key in Google AI Studio.
2. Create a dedicated Firebase service account with the **Cloud Datastore User**
   role.
3. Add `GEMINI_API_KEY` and `FIREBASE_SERVICE_ACCOUNT_JSON` as private
   environment variables in the Netlify site settings. The latter is the
   complete service-account JSON. Never put either value in source code or a
   `VITE_` variable.
4. Redeploy the site. The function uses `gemini-3.5-flash-lite` by default;
   `GEMINI_MODEL` can override it if the model changes.

The function enforces both limits in a Firestore transaction. Gemini quotas
still vary by model and project; check the active limits in Google AI Studio.
Run `npm run test:chatbot` to test the function's quota behavior without live
credentials.