const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(cors());

const authRoutes = require("./routes/auth");
const expenseRoutes = require("./routes/expense");

app.use("/api", authRoutes);
app.use("/api", expenseRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("✅ MongoDB Connected");
  app.listen(5000, () => console.log("🚀 Server running on port 5000"));
})
.catch(err => console.log(err));