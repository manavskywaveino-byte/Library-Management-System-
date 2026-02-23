const Borrow = require("../models/Borrow.model");
const Book = require("../models/Book.model");

// Borrow Book
exports.borrowBook = async (req, res) => {
  try {
    const { memberId, bookId } = req.body;

    const book = await Book.findById(bookId);

    if (!book || book.availableCopies <= 0) {
      return res.status(400).json({ message: "Book not available" });
    }

    // Reduce stock
    book.availableCopies -= 1;
    await book.save();

    // Create borrow record
    const borrow = await Borrow.create({
      memberId,
      bookId
    });

    res.status(201).json(borrow);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Return Book
exports.returnBook = async (req, res) => {
  try {
    const borrow = await Borrow.findById(req.params.id);

    if (!borrow) {
      return res.status(404).json({ message: "Borrow record not found" });
    }

    borrow.status = "returned";
    borrow.returnDate = new Date();
    await borrow.save();

    // Increase stock
    await Book.findByIdAndUpdate(
      borrow.bookId,
      { $inc: { availableCopies: 1 } }
    );

    res.json({ message: "Book returned successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};







// Total Borrowed
exports.totalBorrowed = async (req, res) => {
  try {
    const result = await Borrow.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: 1 }
        }
      }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Member Borrow Report
exports.memberReport = async (req, res) => {
  try {
    const result = await Borrow.aggregate([
      {
        $group: {
          _id: "$memberId",
          totalBorrowed: { $sum: 1 }
        }
      }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Late Count
exports.lateCount = async (req, res) => {
  try {
    const result = await Borrow.aggregate([
      { $match: { status: "late" } },
      { $count: "lateBooks" }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
