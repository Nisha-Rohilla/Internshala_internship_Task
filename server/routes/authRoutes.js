// const express = require("express");
// const { register, login, profile } = require("../controllers/authController");
// const authMiddleware = require("../middleware/authMiddleware");

// const router = express.Router();

// router.post("/register", register);
// router.post("/login", login);
// router.get("/profile", authMiddleware, profile);

// module.exports = router;

const express = require("express");
const router = express.Router();

const { register, login, profile } = require("../controllers/authController");
const auth = require("../middleware/authMiddleware");

router.post("/register", register);
router.post("/login", login);
router.get("/profile", auth, profile);

module.exports = router;
