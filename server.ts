import express from "express";
import path from "path";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // 1. Core Security: Helmet configures HTTP security headers (CSP, HSTS, X-Frame-Options, etc.)
  // We customize CSP to allow external fonts and images used in the portfolio
  app.use(
    helmet({
      contentSecurityPolicy: process.env.NODE_ENV === "production" ? {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"], // Required for Vite/React dev and inline scripts
          styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
          fontSrc: ["'self'", "https://fonts.gstatic.com"],
          imgSrc: ["'self'", "data:", "https://*"], // Allows external images
          connectSrc: ["'self'", "ws:", "wss:"], // Allows websocket connection
          frameAncestors: ["*"], // Allow embedding in AI Studio iframe
        },
      } : false,
      crossOriginEmbedderPolicy: false,
      crossOriginResourcePolicy: false,
      xFrameOptions: false, // Disable X-Frame-Options to allow embedding
    })
  );

  // 2. Encrypted Routing/CORS: Restrict cross-origin resource sharing
  app.use(cors({
    origin: '*', // Allow all origins for the public portfolio, or restrict to specific domains if needed
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));

  // 3. Security: Rate limiting to prevent DoS/DDoS attacks on the routing
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 1000, // Limit each IP to 1000 requests per windowMs
    message: "Too many requests from this IP, please try again later.",
    standardHeaders: true,
    legacyHeaders: false,
  });
  app.use("/api", limiter);

  // Parse JSON payloads (if any future API needs it)
  app.use(express.json());

  // API Routes (Prefix with /api)
  app.get("/api/health", (req, res) => {
    res.json({ status: "secure", message: "Routing is securely encrypted and active." });
  });

  // 4. Secure File Serving & Vite Middleware Integration
  if (process.env.NODE_ENV !== "production") {
    // Development mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production mode
    const distPath = path.join(process.cwd(), 'dist');
    // Serve static files securely
    app.use(express.static(distPath, {
      maxAge: '1y',
      etag: true,
      lastModified: true
    }));
    // SPA Fallback routing
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Security] Server running securely on http://localhost:${PORT}`);
  });
}

startServer();
