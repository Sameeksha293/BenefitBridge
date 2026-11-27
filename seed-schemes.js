import { initializeApp, applicationDefault } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { categories, schemes } from "../schemes.js";

initializeApp({ credential: applicationDefault(), projectId: process.env.GCLOUD_PROJECT });
const db = getFirestore();
const overwrite = process.argv.includes("--overwrite");

async function seed() {
  let inserted = 0;
  let skipped = 0;
  const schemeBatch = db.batch();
  for (const scheme of schemes) {
    const ref = db.collection("schemes").doc(scheme.id);
    const existing = await ref.get();
    if (existing.exists && !overwrite) {
      skipped += 1;
      continue;
    }
    schemeBatch.set(ref, {
      ...scheme,
      published: true,
      dataStatus: "demo",
      verifiedAt: null,
      seededAt: new Date().toISOString()
    }, { merge: true });
    inserted += 1;
  }
  if (inserted) await schemeBatch.commit();

  const categoryBatch = db.batch();
  for (const category of categories) {
    categoryBatch.set(db.collection("schemeCategories").doc(category.id), {
      ...category,
      published: true,
      seededAt: new Date().toISOString()
    }, { merge: true });
  }
  await categoryBatch.commit();
  console.log(`Seed complete: ${inserted} scheme records written, ${skipped} existing records left unchanged, ${categories.length} categories published.`);
  console.log("Every seeded scheme remains dataStatus=demo and must be researched and reviewed before being represented as verified.");
}

seed().catch(error => {
  console.error("Could not seed Firestore:", error);
  process.exitCode = 1;
});
