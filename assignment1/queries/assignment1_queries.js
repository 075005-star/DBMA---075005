// Assignment 1 — MongoDB queries
// First import members.json, books.json and clean_loans.json using the
// mongoimport commands in the main README. Then run this file in mongosh.

use dbms_assignment1;

// 1. Find active student members
db.members.find(
  { membershipType: "Student", active: true },
  { _id: 1, name: 1, email: 1 }
);

// 2. Show books with the highest number of copies
db.books.find(
  {},
  { _id: 1, title: 1, copies: 1 }
).sort({ copies: -1 });

// 3. Count books in each genre
db.books.aggregate([
  { $group: { _id: "$genre", bookCount: { $sum: 1 } } },
  { $sort: { bookCount: -1, _id: 1 } }
]);

// 4. Count loans by member
db.loans.aggregate([
  { $group: { _id: "$memberId", totalLoans: { $sum: 1 } } },
  { $sort: { totalLoans: -1, _id: 1 } }
]);

// 5. Relationship-aware query: show loan details with member name and book title
db.loans.aggregate([
  { $lookup: { from: "members", localField: "memberId", foreignField: "_id", as: "member" } },
  { $unwind: "$member" },
  { $lookup: { from: "books", localField: "bookId", foreignField: "_id", as: "book" } },
  { $unwind: "$book" },
  { $project: {
      _id: 1,
      memberName: "$member.name",
      bookTitle: "$book.title",
      issueDate: 1,
      returnDate: 1
  }},
  { $sort: { issueDate: -1 } }
]);

// 6. Find books that have not been borrowed
db.books.aggregate([
  { $lookup: { from: "loans", localField: "_id", foreignField: "bookId", as: "loanRecords" } },
  { $match: { loanRecords: { $eq: [] } } },
  { $project: { title: 1, author: 1 } }
]);
