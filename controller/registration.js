// // // const path = require("path");
// // // const fs = require("fs");
// // // const { createObjectCsvWriter } = require("csv-writer");
// // // const nodemailer = require("nodemailer");
// // // require("dotenv").config();

// // // // Correct CSV path (inside uploads folder)
// // // const CSV_PATH = path.join(__dirname, "../../uploads/registrations.csv");

// // // // Ensure uploads folder exists
// // // const UPLOADS_DIR = path.dirname(CSV_PATH);
// // // if (!fs.existsSync(UPLOADS_DIR)) {
// // //   fs.mkdirSync(UPLOADS_DIR, { recursive: true });
// // // }

// // // // Handle form submission
// // // exports.registerUser = async (req, res) => {
// // //   const data = req.body;
// // //   const registrationDeadline = new Date(process.env.REGISTRATION_END);

// // //   if (new Date() > registrationDeadline) {
// // //     return res.status(403).json({ error: "Registration closed." });
// // //   }

// // //   try {
// // //     // Create csvWriter dynamically so append check works every time
// // //     const csvWriter = createObjectCsvWriter({
// // //       path: CSV_PATH,
// // //       header: [
// // //         { id: "firstName", title: "First Name" },
// // //         { id: "lastName", title: "Last Name" },
// // //         { id: "gender", title: "Gender" },
// // //         { id: "phone", title: "Phone" },
// // //         { id: "whatsapp", title: "WhatsApp" },
// // //         { id: "groupJoined", title: "Group Joined" },
// // //         { id: "linkedin", title: "LinkedIn" },
// // //         { id: "city", title: "City" },
// // //         { id: "domain", title: "Domain" },
// // //         { id: "experience", title: "Experience" },
// // //         { id: "organization", title: "Organization" },
// // //       ],
// // //       append: fs.existsSync(CSV_PATH), // Append only if file already exists
// // //     });

// // //     await csvWriter.writeRecords([data]);
// // //     res.status(200).json({ message: "✅ Registration successful!" });
// // //   } catch (err) {
// // //     console.error("CSV Write Error:", err);
// // //     res.status(500).json({ error: "❌ Registration failed." });
// // //   }
// // // };

// // // // Send email with CSV
// // // exports.sendCSVByEmail = async () => {
// // //   try {
// // //     if (!fs.existsSync(CSV_PATH)) {
// // //       console.log("📭 No CSV found to send.");
// // //       return;
// // //     }

// // //     const transporter = nodemailer.createTransport({
// // //       service: "gmail",
// // //       auth: {
// // //         user: process.env.EMAIL_USER,
// // //         pass: process.env.EMAIL_PASS,
// // //       },
// // //     });

// // //     const mailOptions = {
// // //       from: `"NGCW Bot" <${process.env.EMAIL_USER}>`,
// // //       to: process.env.RECEIVER_EMAIL,
// // //       subject: "📥 NGCW Final Registration CSV",
// // //       text: "Find the attached list of registered users.",
// // //       attachments: [
// // //         {
// // //           filename: "registrations.csv",
// // //           path: CSV_PATH,
// // //         },
// // //       ],
// // //     };

// // //     await transporter.sendMail(mailOptions);
// // //     console.log("✅ CSV sent to email!");

// // //     // Archive CSV after sending (optional)
// // //     const archivePath = CSV_PATH.replace(".csv", `_${Date.now()}.csv`);
// // //     fs.renameSync(CSV_PATH, archivePath);

// // //   } catch (err) {
// // //     console.error("❌ Failed to send email:", err);
// // //   }
// // // };





// // const path = require("path");
// // const fs = require("fs");
// // const { createObjectCsvWriter } = require("csv-writer");
// // const nodemailer = require("nodemailer");

// // // Correct CSV path (inside uploads folder)
// // const CSV_PATH = path.join(__dirname, "../../uploads/registrations.csv");

// // // Ensure uploads folder exists
// // const UPLOADS_DIR = path.dirname(CSV_PATH);
// // if (!fs.existsSync(UPLOADS_DIR)) {
// //   fs.mkdirSync(UPLOADS_DIR, { recursive: true });
// // }

// // // Handle form submission
// // exports.registerUser = async (req, res) => {
// //   const data = req.body;
// //   const eventEndDate = new Date(data.eventEndDate);

// //   // Check if registration is closed
// //   if (new Date() > eventEndDate) {
// //     // Send CSV and stop new registrations
// //     await exports.sendCSVByEmail();
// //     return res.status(403).json({ error: "❌ Registration closed." });
// //   }

// //   try {
// //     // Create csvWriter dynamically
// //     const csvWriter = createObjectCsvWriter({
// //       path: CSV_PATH,
// //       header: [
// //         { id: "firstName", title: "First Name" },
// //         { id: "lastName", title: "Last Name" },
// //         { id: "gender", title: "Gender" },
// //         { id: "phone", title: "Phone" },
// //         { id: "whatsapp", title: "WhatsApp" },
// //         { id: "joinGroup", title: "Group Joined" },
// //         { id: "linkedin", title: "LinkedIn" },
// //         { id: "city", title: "City" },
// //         { id: "domain", title: "Domain" },
// //         { id: "experience", title: "Experience" },
// //         { id: "organization", title: "Organization" },
// //         { id: "eventId", title: "Event ID" },
// //         { id: "eventEndDate", title: "Event End Date" },
// //       ],
// //       append: fs.existsSync(CSV_PATH),
// //     });

// //     await csvWriter.writeRecords([data]);
// //     res.status(200).json({ message: "✅ Registration successful!" });
// //   } catch (err) {
// //     console.error("CSV Write Error:", err);
// //     res.status(500).json({ error: "❌ Registration failed." });
// //   }
// // };

// // // Send email with CSV
// // exports.sendCSVByEmail = async () => {
// //   try {
// //     if (!fs.existsSync(CSV_PATH)) {
// //       console.log("📭 No CSV found to send.");
// //       return;
// //     }

// //     const transporter = nodemailer.createTransport({
// //       service: "gmail",
// //       auth: {
// //         user: process.env.EMAIL_USER,
// //         pass: process.env.EMAIL_PASS,
// //       },
// //     });

// //     const mailOptions = {
// //       from: `"NGCW Bot" <${process.env.EMAIL_USER}>`,
// //       to: process.env.RECEIVER_EMAIL,
// //       subject: "📥 NGCW Final Registration CSV",
// //       text: "Find the attached list of registered users.",
// //       attachments: [
// //         {
// //           filename: "registrations.csv",
// //           path: CSV_PATH,
// //         },
// //       ],
// //     };

// //     await transporter.sendMail(mailOptions);
// //     console.log("✅ CSV sent to email!");

// //     // Archive CSV after sending
// //     const archivePath = CSV_PATH.replace(".csv", `_${Date.now()}.csv`);
// //     fs.renameSync(CSV_PATH, archivePath);

// //   } catch (err) {
// //     console.error("❌ Failed to send email:", err);
// //   }
// // };




// const path = require("path");
// const fs = require("fs");
// const { createObjectCsvWriter } = require("csv-writer");
// const nodemailer = require("nodemailer");

// // Ensure uploads folder exists
// const UPLOADS_DIR = path.join(__dirname, "../../uploads");
// if (!fs.existsSync(UPLOADS_DIR)) {
//   fs.mkdirSync(UPLOADS_DIR, { recursive: true });
// }

// // 📝 Helper: Create safe file name from eventId/title
// const getEventCSVPath = (eventId) => {
//   const safeName = String(eventId).replace(/[^a-z0-9]/gi, "_").toLowerCase();
//   return path.join(UPLOADS_DIR, `${safeName}_registrations.csv`);
// };

// // 📌 Handle form submission
// exports.registerUser = async (req, res) => {
//   const data = req.body;
//   const eventEndDate = new Date(data.eventEndDate);

//   // If registration closed
//   if (new Date() > eventEndDate) {
//     await exports.sendCSVByEmail(data.eventId);
//     return res.status(403).json({ error: "❌ Registration closed." });
//   }

//   try {
//     const CSV_PATH = getEventCSVPath(data.eventId);

//     // Create csvWriter dynamically
//     const csvWriter = createObjectCsvWriter({
//       path: CSV_PATH,
//       header: [
//         { id: "firstName", title: "First Name" },
//         { id: "lastName", title: "Last Name" },
//         { id: "gender", title: "Gender" },
//         { id: "phone", title: "Phone" },
//         { id: "whatsapp", title: "WhatsApp" },
//         { id: "joinGroup", title: "Group Joined" },
//         { id: "linkedin", title: "LinkedIn" },
//         { id: "city", title: "City" },
//         { id: "domain", title: "Domain" },
//         { id: "experience", title: "Experience" },
//         { id: "organization", title: "Organization" },
//         { id: "eventId", title: "Event ID" },
//         { id: "eventEndDate", title: "Event End Date" },
//       ],
//       append: fs.existsSync(CSV_PATH),
//     });

//     await csvWriter.writeRecords([data]);
//     res.status(200).json({ message: "✅ Registration successful!" });
//   } catch (err) {
//     console.error("CSV Write Error:", err);
//     res.status(500).json({ error: "❌ Registration failed." });
//   }
// };

// // 📩 Send email with specific event CSV
// exports.sendCSVByEmail = async (eventId) => {
//   try {
//     const CSV_PATH = getEventCSVPath(eventId);

//     if (!fs.existsSync(CSV_PATH)) {
//       console.log(`📭 No CSV found for event ${eventId}`);
//       return;
//     }

//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     const mailOptions = {
//       from: `"NGCW Bot" <${process.env.EMAIL_USER}>`,
//       to: process.env.RECEIVER_EMAIL,
//       subject: `📥 Final Registrations for ${eventId}`,
//       text: `Attached is the final registration list for ${eventId}.`,
//       attachments: [
//         {
//           filename: `${eventId}_registrations.csv`,
//           path: CSV_PATH,
//         },
//       ],
//     };

//     await transporter.sendMail(mailOptions);
//     console.log(`✅ CSV for ${eventId} sent to email!`);

//     // Archive CSV after sending
//     const archivePath = CSV_PATH.replace(".csv", `_${Date.now()}.csv`);
//     fs.renameSync(CSV_PATH, archivePath);
//   } catch (err) {
//     console.error("❌ Failed to send email:", err);
//   }
// };




const path = require("path");
const fs = require("fs");
const { createObjectCsvWriter } = require("csv-writer");
const nodemailer = require("nodemailer");

// Use /tmp/uploads in serverless environments (Railway, Vercel, AWS Lambda)
const UPLOADS_DIR =
  process.env.UPLOADS_DIR || (process.env.DEV_MODE === false
    ? '/tmp/uploads'
    : path.join(__dirname, '../uploads'));

// Ensure directory exists
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

console.log("Uploads folder:", UPLOADS_DIR);

// 📝 Helper: Create safe file name from event title
const getEventCSVPath = (eventTitle) => {
  const safeName = String(eventTitle).replace(/[^a-z0-9]/gi, "_").toLowerCase();
  return path.join(UPLOADS_DIR, `${safeName}.csv`);
};

// 📌 Handle form submission
exports.registerUser = async (req, res) => {
  const data = req.body;
  const eventEndDate = new Date(data.eventEndDate);

  // If registration closed
  if (new Date() > eventEndDate) {
    await exports.sendCSVByEmail(data.eventTitle);
    return res.status(403).json({ error: "❌ Registration closed." });
  }

  try {
    const CSV_PATH = getEventCSVPath(data.eventTitle);

    // Create csvWriter dynamically
    const csvWriter = createObjectCsvWriter({
      path: CSV_PATH,
      header: [
        { id: "firstName", title: "First Name" },
        { id: "lastName", title: "Last Name" },
        { id: "gender", title: "Gender" },
        { id: "phone", title: "Phone" },
        { id: "whatsapp", title: "WhatsApp" },
        { id: "joinGroup", title: "Group Joined" },
        { id: "linkedin", title: "LinkedIn" },
        { id: "city", title: "City" },
        { id: "domain", title: "Domain" },
        { id: "experience", title: "Experience" },
        { id: "organization", title: "Organization" },
        { id: "eventId", title: "Event ID" },
        { id: "eventTitle", title: "Event Title" },
        { id: "eventEndDate", title: "Event End Date" },
      ],
      append: fs.existsSync(CSV_PATH),
    });

    await csvWriter.writeRecords([data]);
    res.status(200).json({ message: "✅ Registration successful!" });
  } catch (err) {
    console.error("CSV Write Error:", err);
    res.status(500).json({ error: "❌ Registration failed." });
  }
};

// 📩 Send email with specific event CSV
exports.sendCSVByEmail = async (eventTitle) => {
  try {
    const CSV_PATH = getEventCSVPath(eventTitle);

    if (!fs.existsSync(CSV_PATH)) {
      console.log(`📭 No CSV found for event ${eventTitle}`);
      return;
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"NGCW Bot" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVER_EMAIL,
      subject: `📥 Final Registrations for ${eventTitle}`,
      text: `Attached is the final registration list for ${eventTitle}.`,
      attachments: [
        {
          filename: `${eventTitle.replace(/[^a-z0-9]/gi, "_").toLowerCase()}.csv`,
          path: CSV_PATH,
        },
      ],
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ CSV for ${eventTitle} sent to email!`);

    // Archive CSV after sending
    const archivePath = CSV_PATH.replace(".csv", `_${Date.now()}.csv`);
    fs.renameSync(CSV_PATH, archivePath);
  } catch (err) {
    console.error("❌ Failed to send email:", err);
  }
};
