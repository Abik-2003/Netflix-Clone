import { initializeApp } from "firebase/app";
import {
    createUserWithEmailAndPassword,
    getAuth,
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth/cordova";
import {
    addDoc,
    collection,
    getFirestore
} from "firebase/firestore/lite";
import { toast } from "react-toastify";

const firebaseConfig = {
    apiKey: "AIzaSyDb-p0bVNpq2Awsxp5_FMPRGuMU822b_ZM",
    authDomain: "netflix-clone-1f69b.firebaseapp.com",
    projectId: "netflix-clone-1f69b",
    storageBucket: "netflix-clone-1f69b.firebasestorage.app",
    messagingSenderId: "219299358953",
    appId: "1:219299358953:web:6e039a0cf8dfd29a972878"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


const signup = async (name, email, password) => {
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, "user"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,

        });
    } catch (error) {
        console.log(error);
       toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}

const login = async (email, password) => {
    try {
        await signInWithEmailAndPassword(auth, email, password);


    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));

    }
}
const logout=()=>{
signOut(auth);
}

export {auth,db,login,signup,logout};