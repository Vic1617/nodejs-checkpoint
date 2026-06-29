const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "my_email@gmail.com",
    pass: "my_password"
  }
});

const mailOptions = {
  from: "my_email@gmail.com",
  to: "my_other_email@gmail.com",
  subject: "Node.js Checkpoint",
  text: "Hello from Node.js!"
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log(error);
  }

  console.log("Email sent:", info.response);
});