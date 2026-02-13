const express = require("express");
const router = express.Router();
const { db } = require("../firebase");

/* Add Lost/Found Item */
router.post("/add", async (req, res) => {
  const { name, category, location, type, secretAnswer } = req.body;

  try {
    await db.collection("items").add({
      name,
      category,
      location,
      type, // lost or found
      secretAnswer,
      status: "Open",
      createdAt: new Date()
    });

    res.json({ message: "Item added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* Get All Items */
router.get("/", async (req, res) => {
  const snapshot = await db.collection("items").get();
  let items = [];

  snapshot.forEach(doc => {
    items.push({ id: doc.id, ...doc.data() });
  });

  res.json(items);
});

/* Claim Item */
router.post("/claim", async (req, res) => {
  const { itemId, answer } = req.body;

  try {
    const ref = db.collection("items").doc(itemId);
    const doc = await ref.get();

    if (!doc.exists) {
      return res.status(404).json({ message: "Item not found" });
    }

    if (doc.data().secretAnswer === answer) {
      await ref.update({ status: "Claim Approved" });
      res.json({ message: "Claim verified successfully" });
    } else {
      res.status(401).json({ message: "Wrong verification answer" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
