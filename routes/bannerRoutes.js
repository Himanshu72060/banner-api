const express = require("express");
const router = express.Router();
const Banner = require("../models/Banner");

// ➕ Create Banner
router.post("/", async (req, res) => {
    try {
        const banner = new Banner(req.body);
        await banner.save();
        res.status(201).json(banner);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// 📌 Get All Banners
router.get("/", async (req, res) => {
    try {
        const banners = await Banner.find();
        res.json(banners);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ✏️ Update Banner
router.put("/:id", async (req, res) => {
    try {
        const banner = await Banner.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!banner) return res.status(404).json({ error: "Banner not found" });
        res.json(banner);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ❌ Delete Banner
router.delete("/:id", async (req, res) => {
    try {
        const banner = await Banner.findByIdAndDelete(req.params.id);
        if (!banner) return res.status(404).json({ error: "Banner not found" });
        res.json({ message: "Banner deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
