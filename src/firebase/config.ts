
import { initializeApp, getApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: COLE SUAS CREDENCIAIS DO FIREBASE AQUI
// Você pode encontrar essas credenciais nas configurações do seu projeto no Firebase Console.
const firebaseConfig = {
  "projectId": "studio-5692237763-8dd6a",
  "appId": "1:606115146975:web:0542ccf8ebc768f48e8d6a",
  "apiKey": "AIzaSyAKE1G_gQ0IVb8zRD6DQWQdTNq7cWDkD1E",
  "authDomain": "studio-5692237763-8dd6a.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "606115146975"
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
