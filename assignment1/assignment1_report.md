# Assignment 1 — MongoDB Basics & Data Preparation

## 1. Dataset and scope
This is a small synthetic library-management dataset created for learning MongoDB. It contains **8 members**, **8 books**, and **28 raw loan records**. One document in `loans` represents one book-loan event (one member borrowing one book). Dates are stored as ISO date strings (`YYYY-MM-DD`) to keep the example easy to read.

## 2. Data model and relationships
- `members`: one document per library member; `_id` is the member identifier.
- `books`: one document per book title; `_id` is the book identifier.
- `loans`: one document per borrowing event; `memberId` references `members._id`, and `bookId` references `books._id`.
- `bookSnapshot` is embedded in a loan to retain the title and author as they were when the loan was created. The main book and member records remain referenced to avoid repeating full details.

## 3. Data dictionary

### members
| Field | Meaning | Type | Allowed values / units | Missing allowed? |
|---|---|---|---|---|
| `_id` | Member ID | String | M001 etc.; unique | No |
| `name` | Member name | String | Non-empty text | No |
| `email` | Email | String | Valid-looking email text; unique in this sample | No |
| `membershipType` | Membership category | String | Student / Faculty | No |
| `joinDate` | Joining date | String | YYYY-MM-DD | No |
| `active` | Membership status | Boolean | true / false | No |

### books
| Field | Meaning | Type | Allowed values / units | Missing allowed? |
|---|---|---|---|---|
| `_id` | Book ID | String | B001 etc.; unique | No |
| `title` | Book title | String | Non-empty text | No |
| `author` | Author name | String | Non-empty text | No |
| `genre` | Book category | String | Fiction / Self-help / Finance / Biography / Economics | No |
| `copies` | Number of copies | Integer | 0 or more copies | No |

### loans
| Field | Meaning | Type | Allowed values / units | Missing allowed? |
|---|---|---|---|---|
| `_id` | Loan ID | String | L001 etc.; unique | No |
| `memberId` | Borrowing member | String | Must match a member `_id` | No |
| `bookId` | Borrowed book | String | Must match a book `_id` | No |
| `issueDate` | Date issued | String | YYYY-MM-DD | No |
| `returnDate` | Date returned | String or null | YYYY-MM-DD; null means not yet returned | Yes |
| `bookSnapshot` | Book details at issue time | Embedded object | title and author | No |

## 4. Cleaning and validation
The raw loan file contains deliberate teaching examples of common data-quality problems. These are not presented as real-world errors.

| Check | Finding | Action | Count |
|---|---|---|---:|
| Duplicate loan IDs | One duplicate (`L005`) | Kept first record | 1 removed |
| Missing member ID | One loan has no member ID | Removed because the loan cannot be linked to a member | 1 removed |
| Broken book reference | One loan refers to `B999`, which is not in books | Removed broken reference | 1 removed |
| Date validity | One return date is earlier than issue date | Set return date to null and treated as not yet returned | 1 corrected |
| Required fields and types | Checked IDs, text, dates and copy counts | Valid records retained | No other changes |

**Before/after counts:** raw loans = 28; cleaned loans = 25. Members = 8 and books = 8. All cleaned loan member and book references match existing documents.

## 5. MongoDB commands and explanation
Runnable commands are in `queries/assignment1_queries.js`. They demonstrate:
- `find()` with filters and projections;
- sorting with `sort()`;
- counts and grouping with `$group`;
- relationship-aware queries using `$lookup`;
- a check for books with no matching loan records.

## 6. Sample documents

**Member**
```json
{
  "_id": "M001",
  "name": "Aarav Mehta",
  "email": "aarav.m@example.com",
  "membershipType": "Student",
  "joinDate": "2025-01-12",
  "active": true
}
```

**Book**
```json
{
  "_id": "B001",
  "title": "The Alchemist",
  "author": "Paulo Coelho",
  "genre": "Fiction",
  "copies": 4
}
```

**Loan**
```json
{
  "_id": "L001",
  "memberId": "M001",
  "bookId": "B001",
  "issueDate": "2025-07-01",
  "returnDate": "2025-07-10",
  "bookSnapshot": {
    "title": "The Alchemist",
    "author": "Paulo Coelho"
  }
}
```

## 7. Conclusion
The library data is organised into three related collections. Member and book details are stored once and linked from loan records. The small embedded book snapshot keeps useful historical information in the loan document. After cleaning, the data has unique loan IDs, valid references and consistent dates, so it is ready for basic MongoDB queries.


## Execution note
The query files are written for MongoDB Shell (`mongosh`). The included datasets and expected results have been checked against the cleaned JSON records. Run the commands in your own MongoDB installation before submission and retain the actual shell output as execution evidence.

## Dataset generation rules
- Eight member documents and eight book documents were created with unique IDs.
- Twenty-four normal loan events were created using existing member and book IDs.
- Loan dates fall in July and August 2025; a null return date means the book has not yet been returned.
- Four deliberate quality examples were added to the raw loan file: one duplicate ID, one missing member ID, one invalid book reference and one return date earlier than its issue date.
- The cleaned file applies the actions listed in the cleaning table. No real people or library records are represented.
