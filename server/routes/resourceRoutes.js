const express = require("express");
const router = express.Router();
const {
    getResources,
    createResource,
    updateResource,
    deleteResource,
} = require("../controllers/resourceController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Public route to get resources
router.get("/resources", getResources);

// Admin only routes
router.post(
    "/resources",
    authMiddleware,
    adminMiddleware,
    upload.array("files", 10),
    createResource
);

router.put(
    "/resources/:id",
    authMiddleware,
    adminMiddleware,
    upload.array("files", 10),
    updateResource
);

router.delete(
    "/resources/:id",
    authMiddleware,
    adminMiddleware,
    deleteResource
);

module.exports = router;
