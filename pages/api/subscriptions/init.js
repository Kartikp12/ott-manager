import { db } from "../../../lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import { mockSubscriptions } from "../../../lib/mockSubscriptions";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({ message: "User ID required" });
  }

  try {
    const subsRef = collection(db, "users", userId, "subscriptions");

    for (const sub of mockSubscriptions) {
      await addDoc(subsRef, sub);
    }

    res.status(200).json({ message: "Subscriptions added" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
}
