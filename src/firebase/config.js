//copiamos el código de configuración de firebase y lo pegamos aquí, luego lo exportamos para usarlo en el resto de la aplicación

// Import the functions you need from the SDKs you need
// Import the functions you need from the SDKs you need

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";  

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDWEdta7wbGsG6rz9OaeMnPHdgq0aRWSqQ",
  authDomain: "cafe-del-pueblo.firebaseapp.com",
  projectId: "cafe-del-pueblo",
  storageBucket: "cafe-del-pueblo.firebasestorage.app",
  messagingSenderId: "671468428944",
  appId: "1:671468428944:web:82b8a84b6fdb1ee2078215"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

//para cuando veamos el login
const auth = getAuth(app);

export { db, auth };

