import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  const httpServer = createServer(app);

  return httpServer;
}
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'gauravjena05@gmail.com',
    pass: process.env.EMAIL_PASSWORD // You'll need to set this up in Secrets
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  app.post('/api/send-form', async (req, res) => {
    try {
      const { firstName, lastName, email, companyName, comments } = req.body;
      
      await transporter.sendMail({
        from: 'your-app@example.com',
        to: 'gauravjena05@gmail.com',
        subject: 'New Buyer Form Submission',
        text: `
          New form submission:
          First Name: ${firstName}
          Last Name: ${lastName}
          Email: ${email}
          Company Name: ${companyName}
          Comments: ${comments}
        `
      });
      
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: 'Failed to send email' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
