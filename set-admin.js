import { initializeApp, applicationDefault } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

const email = process.argv[2]?.trim().toLowerCase();
const revoke = process.argv.includes("--revoke");
if (!email || !email.includes("@")) {
  console.error("Usage: npm run set-admin -- user@example.com [--revoke]");
  process.exit(1);
}

initializeApp({ credential: applicationDefault(), projectId: process.env.GCLOUD_PROJECT });
const auth = getAuth();
const db = getFirestore();

try {
  const user = await auth.getUserByEmail(email);
  const claims = { ...(user.customClaims || {}) };
  if (revoke) delete claims.admin;
  else claims.admin = true;
  await auth.setCustomUserClaims(user.uid, claims);
  const adminRef = db.collection("admins").doc(user.uid);
  if (revoke) await adminRef.delete();
  else await adminRef.set({ email: user.email, role: "admin", grantedAt: new Date().toISOString() }, { merge: true });
  console.log(`${revoke ? "Revoked" : "Granted"} admin access for ${user.email}. The user must sign in again to refresh token claims.`);
} catch (error) {
  console.error("Could not update administrator access:", error);
  process.exitCode = 1;
}
