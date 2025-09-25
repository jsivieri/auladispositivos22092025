import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  signOut,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBROI57YOlgKpm2EiTttD7Qdf5h07a8X7k",
  authDomain: "aula2209joao.firebaseapp.com",
  projectId: "aula2209joao",
  storageBucket: "aula2209joao.firebasestorage.app",
  messagingSenderId: "1004561249330",
  appId: "1:1004561249330:web:347c734b70e2337919782b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const registrar = async (email, senha) => {
  try {
    await createUserWithEmailAndPassword(
      auth,
      email,
      senha
    );
    alert("Usuário registrado com sucesso!");
  } catch (error) {
    alert("Erro: " + error.message);
  }
};

export const login = async (email, senha) => {
  try {
    await signInWithEmailAndPassword(auth, email, senha);
    alert("Login realizado!");
  } catch (error) {
    alert("Erro: " + error.message);
  }
};

export const logout = async () => {
  await signOut(auth);
};