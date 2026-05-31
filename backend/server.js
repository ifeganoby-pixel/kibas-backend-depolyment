const fs = require("fs");
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;


// middleware
app.use(cors());
app.use(express.json());

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host:"smtp.gmail.com",
  port: 587,
  sercure:"false",
  auth:{
    user: "kibashadow70@gmail.com",
    pass: "ssln btbw kmdt ldut"
  }
});

// home route
app.get("/", (req, res) => {
  res.send("Backend is alive 🟢");
});
  


// contact route
app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  const mailOptions = {
    from: "YOUR_EMAIL@gmail.com",
    to: "YOUR_EMAIL@gmail.com",
    subject: `New Portfolio Message from ${name}`,
    text: `
Name: ${name}
Email: ${email}
Message: ${message}
    `
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log("Email failed ❌", error);
      return res.json({ success: false });
    }

    console.log("Email sent ✔", info.response);

    res.json({
      success: true,
      message: "Email sent successfully 📧"
    });
  });
});

// start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});