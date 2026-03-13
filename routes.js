const express = require("express");
const router = express.Router();
const { getCollection } = require("./models/index");
const { ObjectId } = require("mongodb");

// GET /api/todos
router.get("/todos", async (req, res) => {
  try {
    const collection = await getCollection();
    const todos = await collection.find({}).toArray();
    res.status(200).json(todos);
  } catch (error) {
    console.error("GET Error:", error);
    res.status(500).json({ error: "Failed to fetch todos" });
  }
});

// PUT /api/todos/:id (The Checkbox Fix)
router.put("/todos/:id", async (req, res) => {
  try {
    const collection = await getCollection();
    const _id = new ObjectId(req.params.id);
    const { status } = req.body; // React sends the new status (true or false)

    // IMPORTANT: We use 'status' directly from the body. 
    // Do NOT use '!status' here or it will toggle back to the old value.
    const result = await collection.updateOne(
      { _id },
      { $set: { status: status } }
    );

    res.status(200).json({ acknowledged: result.acknowledged });
  } catch (error) {
    console.error("PUT Error:", error);
    res.status(500).json({ error: "Failed to update todo" });
  }
});

// DELETE /api/todos/:id
router.delete("/todos/:id", async (req, res) => {
  try {
    const collection = await getCollection();
    const _id = new ObjectId(req.params.id);
    const result = await collection.deleteOne({ _id });
    res.status(200).json({ acknowledged: result.acknowledged });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete todo" });
  }
});

// POST /api/todos
router.post("/todos", async (req, res) => {
  try {
    const collection = await getCollection();
    const { todo } = req.body;
    const result = await collection.insertOne({ todo, status: false });
    res.status(201).json({ _id: result.insertedId, todo, status: false });
  } catch (error) {
    res.status(500).json({ error: "Failed to create" });
  }
});

module.exports = router;