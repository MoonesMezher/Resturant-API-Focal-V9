const express = require("express");
const checkMenu = require("../middlewares/checkMenu.middleware");
const router = express.Router();

const menuController = require("../controllers/menu.controller");

router.get("/", menuController.getAll);

router.get("/:id", [checkMenu], menuController.getById);

router.post("/", menuController.add);

router.put("/:id", [checkMenu], menuController.update);

router.delete("/:id", [checkMenu], menuController.remove);

module.exports = router;