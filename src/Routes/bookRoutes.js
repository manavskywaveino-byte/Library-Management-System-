const express = require("express");
const router = express.Router();
const bookController = require("../controllers/bookController");

router.post("/books", bookController.createBook);
router.get("/books", bookController.getBooks);
router.patch("/books/:id/stock", bookController.updateStock);
router.get("/reports/genres", bookController.genreReport);

module.exports = router;
