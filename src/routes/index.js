const express = require("express");
const router = express.Router();

// Import sub-routers
const authRoutes = require("./authRoutes");
const smsRoutes = require("./smsRoutes");
const userRoutes = require("./userRoutes");

/**
 * Landing page (GET /)
 * Renders the landing.ejs view
 */
router.get("/", (req, res) => {
  res.locals.domainURL = process.env.CAMPAIGN_URL;

  res.render("landing");
});

/**
 * Combine sub-route modules
 * Each module handles its own path definitions
 */
// router.use("/", authRoutes);
// router.use("/", smsRoutes);
// router.use("/", userRoutes);

module.exports = router;
