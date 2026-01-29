// Generate a dummy data in this format in a collection called employees in a db called company

// {
    // name: "Shehryar",
    // salary: 45000000,
    // language: "Python",
    // city: "New York",
    // isManager: true
// }

// Generate 10 such records when a button called generate data is clicked!
// Create an Express app with mongoose to acheive it
// Everytime the button is clicked, you should clear the collection 

import express from "express";
import mongoose from "mongoose";
import { Employee } from "./models/Employee.js";

const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/company")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Generate Dummy Data Route
app.post("/generate-data", async (req, res) => {
  try {
    // 1️⃣ Clear collection
    await Employee.deleteMany({});

    // 2️⃣ Dummy data
    const employees = [
      { name: "Ali", salary: 50000, language: "JavaScript", city: "Lahore", isManager: false },
      { name: "Ahmed", salary: 80000, language: "Python", city: "Karachi", isManager: true },
      { name: "Sara", salary: 60000, language: "Java", city: "Islamabad", isManager: false },
      { name: "Ayesha", salary: 70000, language: "C++", city: "Peshawar", isManager: false },
      { name: "Usman", salary: 90000, language: "Go", city: "Quetta", isManager: true },
      { name: "Hassan", salary: 55000, language: "PHP", city: "Multan", isManager: false },
      { name: "Zain", salary: 65000, language: "Ruby", city: "Faisalabad", isManager: false },
      { name: "Bilal", salary: 85000, language: "Rust", city: "Sialkot", isManager: true },
      { name: "Hamza", salary: 72000, language: "Swift", city: "Gujranwala", isManager: false },
      { name: "Taha", salary: 78000, language: "Kotlin", city: "Rawalpindi", isManager: false }
    ];

    // 3️⃣ Insert data
    await Employee.insertMany(employees);

    res.send("Employees generated successfully!");
  } catch (error) {
    res.status(500).send("Something went wrong");
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
