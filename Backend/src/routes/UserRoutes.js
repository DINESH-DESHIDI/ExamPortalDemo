const express = require("express");
const router = express.Router();

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

const {
  createUser,
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  changeStatus,
} = require("../controllers/userController");

router.post(
  "/create",
  protect,
  authorize("admin"),
  createUser
);

router.get(
  "/",
  protect,
  authorize("admin"),
  getUsers
);

router.get(
  "/:id",
  protect,
  authorize("admin"),
  getUser
);

router.put(
  "/:id",
  protect,
  authorize("admin"),
  updateUser
);

router.delete(
  "/:id",
  protect,
  authorize("admin"),
  deleteUser
);

router.patch(
  "/:id/status",
  protect,
  authorize("admin"),
  changeStatus
);

module.exports = router;