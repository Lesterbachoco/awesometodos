// models/index.js
const { connectToMongoDB, getConnectedClient } = require("../database");

const getCollection = async () => {
  // Ensure MongoDB client is connected
  let client = getConnectedClient();
  if (!client) {
    client = await connectToMongoDB();
  }
  return client.db("todosdb").collection("todos");
};

module.exports = { getCollection };
