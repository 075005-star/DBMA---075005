# DBMS Individual Assignments

This folder contains the two individual DBMS assignments, supporting JSON datasets and MongoDB query files.

## Folder structure
- `assignment1/`: Library Management synthetic dataset, report, cleaning evidence and MongoDB basics queries.
- `assignment2/`: Synthetic Online Retail dataset, two business problem analyses, query scripts and result tables.

## Run in MongoDB
1. Install MongoDB Community Server and MongoDB Shell (`mongosh`).
2. Open a terminal in the relevant assignment folder.
3. Import the JSON files using `mongoimport --db <database> --collection <collection> --file <path> --jsonArray`.
4. Open `mongosh`, select the database using `use <database>`, and run the relevant `.js` query file with `load("queries/filename.js")` after adjusting any insertion/import instructions.

### Assignment 1 imports
From the assignment1 folder:
```bash
mongoimport --db dbms_assignment1 --collection members --file data/members.json --jsonArray
mongoimport --db dbms_assignment1 --collection books --file data/books.json --jsonArray
mongoimport --db dbms_assignment1 --collection loans --file data/clean_loans.json --jsonArray
```

### Assignment 2 import
From the assignment2 folder:
```bash
mongoimport --db dbms_assignment2 --collection orders --file data/clean_orders.json --jsonArray
```

Then in `mongosh`:
```javascript
use dbms_assignment2
load("queries/assignment2_queries.js")
```

## AI-use disclosure
An AI assistant was used to help structure the assignment, generate clearly labelled synthetic practice data, draft MongoDB queries and prepare explanations. The student should run the scripts, check the outputs and be able to explain every query and conclusion.

## Important before submission
- Replace any sample name or placeholder with your own name, roll number and course details if your faculty expects a cover page.
- Run the queries on your MongoDB installation and retain screenshots or copied outputs as evidence.
- Read and understand the queries. Do not submit any result you have not personally verified.
- The assignment page says individual work must be submitted in separate `assignment1/` and `assignment2/` folders in the student's individual repository. Do not include a MongoDB connection string or credentials in GitHub.


**Execution evidence:** The included expected result tables are reconciled against the cleaned JSON datasets. I have not represented them as screenshots or logs from a live MongoDB server. Run the provided MongoDB commands locally and save your actual `mongosh` output before final submission.

The Assignment 2 repeat-customer pipeline uses `$unwind` to calculate item-level sales and `$addToSet` to count distinct order IDs. This keeps the stages straightforward to explain in a viva.
