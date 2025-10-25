import { type WaitlistSignup, type InsertWaitlistSignup, type Product } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createWaitlistSignup(signup: InsertWaitlistSignup): Promise<WaitlistSignup>;
  getAllWaitlistSignups(): Promise<WaitlistSignup[]>;
  getWaitlistSignupByEmail(email: string): Promise<WaitlistSignup | undefined>;
  getAllProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
}

export class MemStorage implements IStorage {
  private waitlistSignups: Map<string, WaitlistSignup>;
  private products: Map<string, Product>;

  constructor() {
    this.waitlistSignups = new Map();
    this.products = new Map();
    this.initializeProducts();
  }

  private initializeProducts() {
    const initialProducts: Product[] = [
      {
        id: "founders-edition-kit",
        name: "Founders Edition Survival Kit",
        tagline: "Complete preparedness in one premium package",
        description:
          "Our flagship collection featuring hand-selected gear for the discerning survivalist. Includes titanium tools, premium shelter, and gourmet meals for 72 hours.",
        imageUrl: "/attached_assets/generated_images/Founders_Edition_survival_kit_product_b0878da0.png",
        price: "$2,499",
        category: "Complete Kits",
        specs: [
          "Titanium multi-tool set",
          "Premium waterproof shelter",
          "72-hour gourmet meal pack",
          "Military-grade water filtration",
          "Hand-stitched leather carry case",
        ],
      },
      {
        id: "titanium-multi-tool",
        name: "Titanium Multi-Tool Set",
        tagline: "Precision engineering meets elegant design",
        description:
          "Crafted from aerospace-grade titanium with ergonomic handles. Each tool is individually tested and carries a lifetime warranty.",
        imageUrl: "/attached_assets/generated_images/Titanium_multi-tool_set_product_aecc09b0.png",
        price: "$899",
        category: "Tools",
        specs: [
          "Aerospace-grade titanium construction",
          "15 precision tools in compact design",
          "Ergonomic carbon fiber handles",
          "Lifetime warranty",
          "Includes premium leather pouch",
        ],
      },
      {
        id: "gourmet-meal-kit",
        name: "Gourmet Long-Life Meal Kit",
        tagline: "Michelin-inspired nutrition that lasts",
        description:
          "Developed with award-winning chefs. Premium ingredients, sophisticated flavors, 25-year shelf life without compromising taste.",
        imageUrl: "/attached_assets/generated_images/Gourmet_meal_kit_product_475bb4f9.png",
        price: "$649",
        category: "Nutrition",
        specs: [
          "30-day supply for one person",
          "Chef-developed recipes",
          "25-year shelf life",
          "No artificial preservatives",
          "Requires minimal water and heat",
        ],
      },
      {
        id: "minimalist-72-bag",
        name: "Minimalist 72-Hour Bag",
        tagline: "Elegance in emergency essentials",
        description:
          "Curated essentials in a sleek, tactical design. Everything you need for three days of self-reliance, thoughtfully organized.",
        imageUrl: "/attached_assets/generated_images/Minimalist_72-hour_bag_product_51ba2f75.png",
        price: "$1,299",
        category: "Bags",
        specs: [
          "Waterproof ripstop construction",
          "Modular organization system",
          "72 hours of premium supplies",
          "Ergonomic weight distribution",
          "Available in Sand, Olive, and Slate",
        ],
      },
    ];

    initialProducts.forEach((product) => {
      this.products.set(product.id, product);
    });
  }

  async createWaitlistSignup(insertSignup: InsertWaitlistSignup): Promise<WaitlistSignup> {
    const existingSignup = await this.getWaitlistSignupByEmail(insertSignup.email);
    if (existingSignup) {
      throw new Error("Email already registered on waitlist");
    }

    const id = randomUUID();
    const signup: WaitlistSignup = {
      ...insertSignup,
      id,
      createdAt: new Date(),
    };
    this.waitlistSignups.set(id, signup);
    return signup;
  }

  async getAllWaitlistSignups(): Promise<WaitlistSignup[]> {
    return Array.from(this.waitlistSignups.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getWaitlistSignupByEmail(email: string): Promise<WaitlistSignup | undefined> {
    return Array.from(this.waitlistSignups.values()).find(
      (signup) => signup.email.toLowerCase() === email.toLowerCase()
    );
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }
}

export const storage = new MemStorage();
