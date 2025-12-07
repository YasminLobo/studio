
import { initializeApp, getApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: COLE SUAS CREDENCIAIS DO FIREBASE AQUI
// Você pode encontrar essas credenciais nas configurações do seu projeto no Firebase Console.
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};

// --- Não edite abaixo desta linha ---

let app;
let db;
let auth;

if (firebaseConfig.apiKey !== "YOUR_API_KEY") {
  app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
  db = getFirestore(app);
  auth = getAuth(app);
} else {
  console.warn("Configuração do Firebase está incompleta. Por favor, adicione suas credenciais em src/firebase/config.ts");
}

export { app, db, auth };
