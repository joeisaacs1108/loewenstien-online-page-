import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { google } from "googleapis";
import nodemailer from "nodemailer";
import cors from "cors";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cors());

  // API routes
  app.post("/api/submit-application", async (req, res) => {
    const { fullName, idNumber, currentPhase, mentorName, motivation, email } = req.body;

    // Validate required fields
    if (!fullName || !idNumber || !currentPhase || !motivation) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    try {
      // 1. Write to Google Sheets (if configured)
      if (process.env.GOOGLE_SERVICE_ACCOUNT_KEY && process.env.SHEET_ID) {
        const auth = new google.auth.GoogleAuth({
          credentials: JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY),
          scopes: ["https://www.googleapis.com/auth/spreadsheets"],
        });
        const client = await auth.getClient();
        const sheets = google.sheets({ version: "v4", auth: client as any });
        
        await sheets.spreadsheets.values.append({
          spreadsheetId: process.env.SHEET_ID,
          range: "Applications!A:F",
          valueInputOption: "USER_ENTERED",
          requestBody: {
            values: [[new Date().toISOString(), fullName, idNumber, currentPhase, mentorName, motivation]],
          },
        });
      } else {
        console.warn("Google Sheets integration not configured. Skipping sheet update.");
      }

      // 2. Send Emails (if SMTP configured)
      if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: parseInt(process.env.SMTP_PORT || "587"),
          secure: process.env.SMTP_SECURE === "true",
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        // Email to applicant
        if (email) {
          await transporter.sendMail({
            from: '"U-turn Housing" <info@homeless.org.za>',
            to: email,
            subject: "Application Received: Loewenstein House",
            text: `Hello ${fullName},\n\nYour application for 20 Deodar Street has been received and is being reviewed by the housing manager.\n\nBest regards,\nU-turn Team`,
          });
        }

        // Email to manager
        await transporter.sendMail({
          from: '"System" <info@homeless.org.za>',
          to: process.env.MANAGER_EMAIL || "manager@homeless.org.za",
          subject: "NEW APPLICATION: Loewenstein House",
          text: `New applicant: ${fullName}\nID: ${idNumber}\nPhase: ${currentPhase}\nMentor: ${mentorName}\nMotivation: ${motivation}`,
        });
      } else {
        console.warn("SMTP integration not configured. Skipping email notifications.");
      }

      res.status(200).json({ message: "Application submitted successfully" });
    } catch (error: any) {
      console.error("Submission error:", error);
      res.status(500).json({ error: "Failed to submit application: " + error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
