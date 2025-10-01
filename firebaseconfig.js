// Ensure Firebase is available before using it
if (typeof firebase === "undefined") {
    console.error("Firebase SDK not loaded!");
} else {
    const firebaseConfig = {
        apiKey: "AIzaSyB9LfDItuEsMzmqm-c4mcw8G3T1owNoHqU",
        authDomain: "shopmart2.firebaseapp.com",
        projectId: "shopmart2",
        storageBucket: "shopmart2.firebasestorage.app",
        messagingSenderId: "936838935663",
        appId: "1:936838935663:web:9ca4020df584ce356fc99a",
        measurementId: "G-MFQ56VVTJ6"
      };
      

    // Initialize Firebase only if not already initialized
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }

    // Define auth and db
    const auth = firebase.auth();
    const db = firebase.firestore();

    console.log("Firebase Initialized Successfully");
}
