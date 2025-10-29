const express = require("express");
const CategoryController = require("../controllers/CategoryController");

const router = express.Router();

router.get("/paths", CategoryController.getPaths);
router.get("/:id", CategoryController.getById);

module.exports = router;
