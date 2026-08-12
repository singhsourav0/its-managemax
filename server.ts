import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client server-side
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;
if (apiKey) {
  aiClient = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// In-memory store for inquiries/leads and applications
const inquiries: Array<{
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  message: string;
  createdAt: string;
}> = [];

const applications: Array<{
  id: string;
  jobId: string;
  name: string;
  email: string;
  phone: string;
  experienceYears: string;
  resumeName: string;
  createdAt: string;
}> = [];

// API Routes
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    company: "ManageMax Solutions Pvt Ltd",
    timestamp: new Date().toISOString(),
  });
});

// AI Solutions Advisor Route
app.post("/api/ai-advisor", async (req, res) => {
  try {
    const { message, sector, budget, userCount } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    if (!aiClient) {
      // Fallback response if no Gemini API Key is present
      return res.json({
        response: `Thank you for reaching out regarding ${sector || "your business"}! Based on your requirement, ManageMax Solutions Pvt Ltd recommends our specialized ${
          sector === "Education" ? "EduPulse School ERP with WhatsApp Attendance & Fee Alert modules" :
          sector === "Healthcare" ? "CareMatrix Health OS with automated OPD queues and patient WhatsApp updates" :
          sector === "Retail & Logistics" ? "LogiTrack Retail Hub with live inventory sync and automated order dispatches" :
          "Custom Business Automation Suite"
        }. Our engineering team can deploy a turnkey solution within 3-6 weeks. Feel free to use our interactive Project Estimator or contact our technical team for a detailed RFP.`,
        recommendedProduct: sector === "Education" ? "EduPulse ERP" : sector === "Healthcare" ? "CareMatrix Health OS" : sector === "Retail & Logistics" ? "LogiTrack & Retail 360" : "WhatsApp Business API Automation",
        estimatedTimeline: "3-6 Weeks",
        suggestedModules: [
          "Core Administrative Dashboard",
          "WhatsApp Business API Integration",
          "Role-based Access Control",
          "Automated Reports & Analytics"
        ]
      });
    }

    const systemPrompt = `You are the Lead Solutions Architect at ManageMax Solutions Pvt Ltd, an elite software solutions and SaaS engineering company.
ManageMax Solutions Pvt Ltd specializes in:
1. EduPulse ERP (School Management Software - attendance, fees, exams, parent portal, bus tracking)
2. CareMatrix Health OS (Healthcare Management - patient EHR, OPD/IPD queue, pharmacy, lab billing)
3. LogiTrack Retail & Logistics Hub (Multi-store inventory, POS, RFID tracking, delivery dispatch)
4. Connect360 WhatsApp Business API Integration (real-time automated client communication, support bots, transactional alerts)
5. Custom Software & SME Business Automation Tools.

The user is asking for technical guidance or software recommendation.
Keep your response professional, helpful, concise (150-250 words), and tailored to ManageMax Solutions' actual product offerings and services.

User Details provided:
- Sector: ${sector || "General"}
- Estimated Users/Scale: ${userCount || "Not specified"}
- Budget Range: ${budget || "Not specified"}

Format your response as valid JSON with keys:
"response": (string, friendly technical response),
"recommendedProduct": (string name of recommended ManageMax product or service),
"estimatedTimeline": (string e.g. "2-4 Weeks" or "4-8 Weeks"),
"suggestedModules": (array of 3-5 key feature modules to include)`;

    const prompt = `Client Query: "${message}"`;

    const geminiRes = await aiClient.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
      },
    });

    const text = geminiRes.text;
    if (!text) {
      throw new Error("No text returned from Gemini");
    }

    const parsed = JSON.parse(text);
    return res.json(parsed);
  } catch (error: any) {
    console.error("AI Advisor Error:", error);
    return res.status(500).json({
      error: "Failed to generate AI advice",
      fallbackMessage: "ManageMax Solutions Pvt Ltd offers tailored software solutions across Education, Healthcare, Retail, and Enterprise Automation. Please speak with our engineering leads via the Contact form.",
    });
  }
});

// Contact & RFP Submission Route
app.post("/api/contact", (req, res) => {
  const { name, email, phone, company, interest, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required." });
  }

  const id = `INQ-${Date.now().toString().slice(-6)}`;
  const newInquiry = {
    id,
    name,
    email,
    phone: phone || "N/A",
    company: company || "N/A",
    interest: interest || "General Inquiry",
    message,
    createdAt: new Date().toISOString(),
  };

  inquiries.push(newInquiry);

  return res.json({
    success: true,
    inquiryId: id,
    message: "Thank you! Your inquiry has been logged. A ManageMax Solutions Consultant will contact you within 2 business hours.",
    details: newInquiry,
  });
});

// WhatsApp API Simulator Route
app.post("/api/whatsapp-simulator", (req, res) => {
  const { template, recipientPhone, customText } = req.body;

  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  let messageBody = customText;
  if (!customText) {
    if (template === "school_fee") {
      messageBody = "🎓 *EduPulse Alert*: Dear Parent, fee receipt for Q3 (Ref: #8892) has been successfully generated. Click to view: https://managemax.tech/r/f8892";
    } else if (template === "doctor_appointment") {
      messageBody = "🩺 *CareMatrix Update*: Dr. Sarah Jenkins is ready for your 03:30 PM appointment (Token #14). Please proceed to Room 204.";
    } else if (template === "order_dispatched") {
      messageBody = "📦 *LogiTrack Notification*: Order #84920 has been dispatched via Express Fleet. Track live location: https://managemax.tech/t/84920";
    } else {
      messageBody = "🤖 *ManageMax Connect360*: Hello! How can ManageMax Automation assist your business operations today? Reply 1 for Demos, 2 for Support.";
    }
  }

  return res.json({
    status: "DELIVERED",
    messageId: `wamid.HBgL${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
    timestamp,
    recipientPhone: recipientPhone || "+1 (555) 019-2831",
    payload: {
      messaging_product: "whatsapp",
      type: "template",
      renderedText: messageBody,
    },
  });
});

// Career Application Route
app.post("/api/careers/apply", (req, res) => {
  const { jobId, name, email, phone, experienceYears, resumeName } = req.body;

  if (!name || !email || !jobId) {
    return res.status(400).json({ error: "Missing required fields for application." });
  }

  const id = `APP-${Date.now().toString().slice(-6)}`;
  const newApp = {
    id,
    jobId,
    name,
    email,
    phone: phone || "N/A",
    experienceYears: experienceYears || "N/A",
    resumeName: resumeName || "Resume.pdf",
    createdAt: new Date().toISOString(),
  };

  applications.push(newApp);

  return res.json({
    success: true,
    applicationId: id,
    message: "Application submitted successfully! Our Talent Acquisition team will review your profile within 3 working days.",
  });
});

async function startServer() {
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
    console.log(`ManageMax Solutions Server running on http://localhost:${PORT}`);
  });
}

startServer();
