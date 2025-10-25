import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWaitlistSignupSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/waitlist", async (req, res) => {
    try {
      const validatedData = insertWaitlistSignupSchema.parse(req.body);
      const signup = await storage.createWaitlistSignup(validatedData);
      res.json(signup);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      } else if (error instanceof Error && error.message.includes("already registered")) {
        res.status(409).json({ 
          message: "This email is already on the waitlist" 
        });
      } else {
        res.status(500).json({ 
          message: "Failed to add to waitlist" 
        });
      }
    }
  });

  app.get("/api/waitlist", async (req, res) => {
    try {
      const signups = await storage.getAllWaitlistSignups();
      res.json(signups);
    } catch (error) {
      res.status(500).json({ 
        message: "Failed to fetch waitlist signups" 
      });
    }
  });

  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getAllProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ 
        message: "Failed to fetch products" 
      });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProductById(req.params.id);
      if (!product) {
        res.status(404).json({ 
          message: "Product not found" 
        });
        return;
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ 
        message: "Failed to fetch product" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
