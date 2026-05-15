const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const leadRoutes = require("./routes/leadRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/leads", leadRoutes);
mongoose.connect("mongodb://sayyadaarifasayyad_db_user:crm12345@ac-i8dld6i-shard-00-00.oersxi8.mongodb.net:27017,ac-i8dld6i-shard-00-01.oersxi8.mongodb.net:27017,ac-i8dld6i-shard-00-02.oersxi8.mongodb.net:27017/minicrm?ssl=true&replicaSet=atlas-cn1fhd-shard-0&authSource=admin&appName=MiniCRM")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("CRM Backend Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});