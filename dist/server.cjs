"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
var import_stripe = __toESM(require("stripe"), 1);
var import_compression = __toESM(require("compression"), 1);
async function startServer() {
  const app = (0, import_express.default)();
  const PORT = 3e3;
  app.use((0, import_compression.default)());
  app.use(import_express.default.json());
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });
  let stripeClient = null;
  function getStripe() {
    if (!stripeClient) {
      const key = process.env.STRIPE_SECRET_KEY;
      if (!key) {
        throw new Error("STRIPE_SECRET_KEY environment variable is required");
      }
      stripeClient = new import_stripe.default(key);
    }
    return stripeClient;
  }
  app.post("/api/create-checkout-session", async (req, res) => {
    try {
      const { items, customerDetails } = req.body;
      const line_items = items.map((item) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: item.name
          },
          unit_amount: Math.round(item.price * 100)
          // convert to cents
        },
        quantity: item.qty
      }));
      const stripe = getStripe();
      const origin = req.headers.origin || `http://localhost:${PORT}`;
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items,
        mode: "payment",
        success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/short-drama-showcase`,
        customer_email: customerDetails.email,
        metadata: {
          // Pass in some data for webhooks
          filmTitle: customerDetails.filmTitle,
          director: customerDetails.director,
          company: customerDetails.company
        }
      });
      res.json({ url: session.url });
    } catch (e) {
      console.error("Checkout error:", e);
      if (e.message.includes("STRIPE_SECRET_KEY")) {
        res.status(500).json({ error: "missing_stripe_key", message: "Stripe API Key is missing. Check your environment variables." });
      } else {
        res.status(500).json({ error: "stripe_error", message: e.message || "Internal Server Error" });
      }
    }
  });
  app.post("/api/create-donation-session", async (req, res) => {
    try {
      const { amount, frequency } = req.body;
      const stripe = getStripe();
      const origin = req.headers.origin || `http://localhost:${PORT}`;
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: "Donation to Global Film Alliance",
                description: frequency === "monthly" ? "Monthly Donation" : "One-time Donation"
              },
              unit_amount: Math.round(Number(amount) * 100),
              recurring: frequency === "monthly" ? { interval: "month" } : void 0
            },
            quantity: 1
          }
        ],
        mode: frequency === "monthly" ? "subscription" : "payment",
        success_url: `${origin}/donate`,
        cancel_url: `${origin}/donate`
      });
      res.json({ url: session.url });
    } catch (e) {
      console.error("Donation checkout error:", e);
      if (e.message.includes("STRIPE_SECRET_KEY")) {
        res.status(500).json({ error: "missing_stripe_key", message: "Stripe API Key is missing." });
      } else {
        res.status(500).json({ error: "stripe_error", message: e.message || "Internal Server Error" });
      }
    }
  });
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa",
      base: "/"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath, {
      maxAge: "1y",
      etag: true,
      lastModified: true
    }));
    app.get("*all", (req, res) => {
      res.setHeader("Cache-Control", "no-cache");
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
