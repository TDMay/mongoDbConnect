const { MongoClient } = require("mongodb");
require("dotenv").config();

const client = new MongoClient(process.env.URI);
const dbName = "Crud";
let db;

async function connectToDB() {
  await client.connect();
  console.log("Conectado ao MongoDB");
  db = client.db(dbName);
}

function getDB() {
  return db;
}

module.exports = { connectToDB, getDB };
