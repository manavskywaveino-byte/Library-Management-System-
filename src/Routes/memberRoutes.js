const express = require("express");
const router = express.Router();
const memberController = require("../controllers/memberController");

router.post("/members", memberController.createMember);
router.get("/members", memberController.getMembers);
router.get("/reports/members-active", memberController.getActiveCount);

module.exports = router;
