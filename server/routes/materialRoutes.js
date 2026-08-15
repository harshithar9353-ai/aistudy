const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const materialController = require("../controllers/materialController");
const auth = require("../middleware/auth");
const Material = require("../models/Material");

// Upload material
router.post(
  "/upload",
  auth,
  upload.single("file"),
  materialController.uploadMaterial
);

// Get all materials
router.get("/", auth, materialController.getMaterials);

// Get single material
router.get("/:id", auth, materialController.getMaterialById);

// Delete material
router.delete("/:id", auth, async (req, res) => {
  try {
    const material = await Material.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!material) {
      return res.status(404).json({ message: "Material not found" });
    }

    await Material.findByIdAndDelete(req.params.id);

    res.json({ message: "Material deleted successfully" });
  } catch (err) {
    console.error("DELETE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;