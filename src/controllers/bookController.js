const Book = require("../models/Book.model");
// Add Book
exports.createBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get All Books
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Stock using $inc
exports.updateStock = async (req, res) => {
  try {
    const { value } = req.body;

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { $inc: { availableCopies: value } },
      { new: true }
    );

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Genre Report
exports.genreReport = async (req, res) => {
  try {
    const result = await Book.aggregate([
      {
        $group: {
          _id: "$genre",
          totalBooks: { $sum: 1 }
        }
      }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
