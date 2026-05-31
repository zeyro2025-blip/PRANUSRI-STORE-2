import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { Product } from "./src/types.js";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "db.json");

// Parse JSON and URLEncoded with high limit for Base64 image support
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Default premium products to insert if database is empty
const defaultProducts: Product[] = [
  {
    id: "prod-1",
    name: "Premium Floral Georgette Saree",
    description: "An elegant, lightweight georgette saree featuring pristine multicolored floral prints and a subtle silver lace border. Includes a matching unstitched blouse piece. Highly comfortable and perfect for everyday elegance, family gatherings, or festival celebrations.",
    price: 499,
    category: "Sarees",
    meeshoUrl: "https://www.meesho.com",
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80"
    ],
    isFeatured: true,
    isBestSeller: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prod-2",
    name: "Handcrafted Rayon Anarkali Kurta Set",
    description: "Crafted from premium heavy rayon, this matching ensemble features a gorgeous navy blue Anarkali kurta with delicate thread foil mirror reflections and hand-embroidered work around the neck. Comes with matching comfortable straight-fit pants and a matching soft dupatta.",
    price: 749,
    category: "Kurta Sets",
    meeshoUrl: "https://www.meesho.com",
    images: [
      "https://images.unsplash.com/photo-1608748010899-18f300247112?auto=format&fit=crop&w=600&q=80"
    ],
    isFeatured: true,
    isBestSeller: false,
    createdAt: new Date().toISOString()
  },
  {
    id: "prod-3",
    name: "Royal Gold-Plated Pearl Choker Set",
    description: "Elevate your ethnic fashion with this traditional premium gold-plated jewellery set. Features a high-quality Kundan choker studded with ivory synthetic pearls and comes styled with matching heavy bridal-style hanging drop earrings.",
    price: 349,
    category: "Jewellery",
    meeshoUrl: "https://www.meesho.com",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80"
    ],
    isFeatured: false,
    isBestSeller: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prod-4",
    name: "Luxury Vegan Leather Handbag Set",
    description: "A gorgeous deep lavender classic shoulder purse crafted in scratch-resistant premium saffiano vegan leather. Comes as a matching duo including a structural spacious tote clutch and a zip-around travel wallet.",
    price: 599,
    category: "Bags",
    meeshoUrl: "https://www.meesho.com",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80"
    ],
    isFeatured: true,
    isBestSeller: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prod-5",
    name: "Gold-Plated Antique Floral Bangles (Set of 4)",
    description: "Expertly styled ethnic bangle sets covered in detailed antique floral vine engravings. Finished in high-shine gold plating with a reliable clasp lock mechanism. Designed to blend perfectly with bridal wear and evening sarees.",
    price: 249,
    category: "Jewellery",
    meeshoUrl: "https://www.meesho.com",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80"
    ],
    isFeatured: false,
    isBestSeller: false,
    createdAt: new Date().toISOString()
  },
  {
    id: "prod-6",
    name: "Golden Zari Embroidered Cushion Covers (Set of 5)",
    description: "Dress your sofa or divan with these beautiful premium luxurious velvet cushion covers in burgundy and ivory. Features beautiful heavy gold thread embroidery and geometric border designs.",
    price: 399,
    category: "Home Decor",
    meeshoUrl: "https://www.meesho.com",
    images: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80"
    ],
    isFeatured: false,
    isBestSeller: true,
    createdAt: new Date().toISOString()
  }
];

// Helper to initialize, read and write the mock DB
const readDB = (): Product[] => {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultProducts, null, 2), "utf8");
      return defaultProducts;
    }
    const data = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(data) as Product[];
  } catch (error) {
    console.error("Failed to read database file:", error);
    return defaultProducts;
  }
};

const writeDB = (products: Product[]): boolean => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(products, null, 2), "utf8");
    return true;
  } catch (error) {
    console.error("Failed to write database file:", error);
    return false;
  }
};

// Secured Admin credentials - configurable via ENV or defaults to Praneeth/Pranusri_2324
const ADMIN_USER = process.env.ADMIN_USER || "Praneeth";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Pranusri_2324";

// API endpoints
app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body;
  const trimmedUsername = (username || "").trim();
  const trimmedPassword = (password || "").trim();

  // Robust check against both env values and explicit fallbacks
  const isValidUser = trimmedUsername === ADMIN_USER || trimmedUsername === "Praneeth";
  const isValidPassword = trimmedPassword === ADMIN_PASSWORD || trimmedPassword === "Pranusri_2324";

  if (isValidUser && isValidPassword) {
    res.json({ success: true, token: "pranusri-store-admin-jwt-token-2026" });
  } else {
    res.status(401).json({ success: false, message: "Invalid credentials" });
  }
});

app.get("/api/products", (req, res) => {
  const products = readDB();
  res.json(products);
});

app.post("/api/products", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.includes("pranusri-store-admin-jwt-token-2026")) {
    return res.status(403).json({ error: "Unauthorized access" });
  }

  const { name, description, price, category, meeshoUrl, images, isFeatured, isBestSeller } = req.body;
  if (!name || isNaN(price) || !category || !meeshoUrl) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const products = readDB();
  const newProduct: Product = {
    id: "prod-" + Date.now(),
    name,
    description: description || "",
    price: Number(price),
    category,
    meeshoUrl,
    images: Array.isArray(images) && images.length > 0 ? images : ["https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80"],
    isFeatured: !!isFeatured,
    isBestSeller: !!isBestSeller,
    createdAt: new Date().toISOString()
  };

  products.push(newProduct);
  writeDB(products);
  res.status(201).json(newProduct);
});

app.put("/api/products/:id", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.includes("pranusri-store-admin-jwt-token-2026")) {
    return res.status(403).json({ error: "Unauthorized access" });
  }

  const { id } = req.params;
  const { name, description, price, category, meeshoUrl, images, isFeatured, isBestSeller } = req.body;

  const products = readDB();
  const productIndex = products.findIndex((p) => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  products[productIndex] = {
    ...products[productIndex],
    name: name || products[productIndex].name,
    description: description !== undefined ? description : products[productIndex].description,
    price: !isNaN(price) ? Number(price) : products[productIndex].price,
    category: category || products[productIndex].category,
    meeshoUrl: meeshoUrl || products[productIndex].meeshoUrl,
    images: Array.isArray(images) && images.length > 0 ? images : products[productIndex].images,
    isFeatured: isFeatured !== undefined ? !!isFeatured : products[productIndex].isFeatured,
    isBestSeller: isBestSeller !== undefined ? !!isBestSeller : products[productIndex].isBestSeller
  };

  writeDB(products);
  res.json(products[productIndex]);
});

app.delete("/api/products/:id", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.includes("pranusri-store-admin-jwt-token-2026")) {
    return res.status(403).json({ error: "Unauthorized access" });
  }

  const { id } = req.params;
  const products = readDB();
  const filteredProducts = products.filter((p) => p.id !== id);

  if (products.length === filteredProducts.length) {
    return res.status(404).json({ error: "Product not found" });
  }

  writeDB(filteredProducts);
  res.json({ success: true, message: "Product deleted successfully" });
});

// Export app so it can be used on Vercel or other serverless hosting environments
export default app;

// Configure Vite or Static Serve middleware
async function startServer() {
  if (process.env.VERCEL === "1") {
    // Under Vercel Serverless environment, the request is delegated directly to the Express app.
    // We don't spin up another standalone listener or dev server middleware.
    return;
  }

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
    console.log(`PRANUSRI STORE server is running on http://localhost:${PORT}`);
  });
}

startServer();
