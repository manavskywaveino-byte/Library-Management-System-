const express = require("express");
const router = express.Router();
const borrowController = require("../controllers/borrowController");

router.post("/borrow", borrowController.borrowBook);
router.patch("/borrow/:id/return", borrowController.returnBook);
router.get("/reports/borrowed-total", borrowController.totalBorrowed);
router.get("/reports/member-borrow", borrowController.memberReport);
router.get("/reports/late-count", borrowController.lateCount);

module.exports = router;
