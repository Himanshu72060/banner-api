const mongoose = require("mongoose");

const bannerSchema = new mongoose.Schema({
    percent: { type: Number, required: true },
    name: { type: String, required: true },
    date: { type: Date, required: true },
    brand: { type: String, required: true },
    saleType: { type: String, required: true },
    description: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Banner", bannerSchema);
