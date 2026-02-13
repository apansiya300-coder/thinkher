const express = require("express");
const router = express.Router();
const { db } = require("../firebase");

/* View All Items */
router.get("/items", async (req, res) => {
  const snapshot = await db.collection("items").get();
  let items = [];

  snapshot.forEach(doc => {
    items.push({ id: doc.id, ...doc.data() });
  });

  res.json(items);
});

/* Delete Fake Item */
router.delete("/item/:id", async (req, res) => {
  const { id } = req.params;
  await db.collection("items").doc(id).delete();
  res.json({ message: "Item deleted" });
});

module.exports = router;
