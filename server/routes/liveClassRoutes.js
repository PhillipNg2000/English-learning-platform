const express = require("express");
const router = express.Router();
const {
    getLiveClasses,
    createLiveClass,
    updateLiveClass,
    deleteLiveClass
} = require("../controllers/liveClassController");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Public (requires login in frontend usually, but let's make it public to fetch list)
router.get("/live-classes", getLiveClasses);

// Admin only
router.post("/live-classes", authMiddleware, adminMiddleware, createLiveClass);
router.put("/live-classes/:id", authMiddleware, adminMiddleware, updateLiveClass);
router.delete("/live-classes/:id", authMiddleware, adminMiddleware, deleteLiveClass);

module.exports = router;
