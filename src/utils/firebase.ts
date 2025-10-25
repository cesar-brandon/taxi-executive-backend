import admin from "firebase-admin";

// Solo inicializar Firebase si estamos en producción o si tenemos una configuración válida
if (process.env.NODE_ENV === "production" && process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
  try {
    const serviceAccount = JSON.parse(
      process.env.FIREBASE_SERVICE_ACCOUNT_KEY as string
    );

    serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, "\n");

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  } catch (error) {
    console.warn("Firebase initialization failed:", error);
  }
} else {
  console.log("Firebase no inicializado - modo desarrollo local");
}

export default admin;
