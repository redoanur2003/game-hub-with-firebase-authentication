import React, { useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../firebase.init';
import { AuthContext } from '../AuthContex/AuthContex';

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)

    useEffect(() => {
        const userData = onAuthStateChanged(auth, (currentUser) => {
            console.log("User is: ", createUser);
            setUser(currentUser);
        })
        return () => {
            userData();
        }

    }, [])

    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    }

    const signInUser = (email, password) => {
        console.log('for singin: ', email)
        return signInWithEmailAndPassword(auth, email, password)
    }

    const googleSign = () => {
        return signInWithPopup(auth, googleProvider);
    }
    const logOut = () => {
        return signOut(auth);
    }

    const info = {
        user,
        createUser,
        signInUser,
        logOut,
        googleSign
    }
    return (
        <div>
            <AuthContext value={info}>{children}</AuthContext>
        </div>
    );
};

export default AuthProvider;