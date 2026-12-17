# Assignment 2 — Two Business Problems, Analysed With Queries

## 1. Dataset source and scope
A small **synthetic online-retail order dataset** was created for this assignment. It is not copied from a company or public dataset and contains no personal information. The records were generated for academic practice, so there is no third-party licence restriction. One document represents one customer order (invoice), and its purchased products are stored in an embedded `items` array.

- Period: 1 January 2026 to 31 March 2026
- Raw records: 62
- Cleaned records: 60
- Fields: order ID, order date, customer ID, city, status and item details
- Currency: GBP (£), used consistently in this synthetic example

## 2. Data model and data dictionary

### `orders` collection
| Field | Meaning | Type | Units / allowed values | Missing allowed? |
|---|---|---|---|---|
| `_id` | Order ID | String | Unique, ORD001 etc. | No |
| `orderDate` | Date of order | String | YYYY-MM-DD; within stated period | No |
| `customerId` | Customer identifier | String | C001 etc. | No |
| `city` | Customer city | String | Gurugram / Delhi / Noida / Jaipur | No |
| `status` | Order status | String | Completed / Cancelled | No |
| `items` | Products in the order | Array of objects | At least one item | No |
| `items.sku` | Product code | String | P001 etc. | No |
| `items.productName` | Product name | String | Non-empty text | No |
| `items.category` | Product category | String | Stationery / Home / Accessories | No |
| `items.quantity` | Units ordered | Integer | Positive units | No |
| `items.unitPrice` | Price per unit | Number | GBP (£), non-negative | No |

## 3. Data preparation and quality checks
The raw file has two deliberate issues added for demonstration: one duplicate order ID and one record without a customer ID. The duplicate was removed, and the incomplete order was excluded because customer-level analysis needs a customer ID.

| Check | Raw finding | Action |
|---|---|---|
| Duplicate order ID | One repeated order ID | Kept the first occurrence |
| Missing customer ID | One order without customer ID | Excluded from cleaned analysis |
| Status values | Checked against Completed / Cancelled | No invalid status remained |
| Date and item values | Checked date range, positive quantity and non-negative price | Invalid records would be excluded; no other issues found |
| Reconciliation | Counted completed and cancelled orders | Their sum matches cleaned order count |

**Before/after:** 62 raw documents → 60 cleaned documents. The cleaned data contains 56 completed orders and 4 cancelled orders.

## 4. Business Problem 1 — Which product categories generate the highest sales value?

- **Stakeholder:** Sales Manager
- **Decision:** Decide which product categories should receive more promotional attention and shelf visibility.
- **Population:** All cleaned orders with status `Completed`.
- **Period:** 1 January 2026 to 31 March 2026.
- **Metric:** Sales value by category = sum of quantity × unit price. Units sold are shown as supporting information.
- **Fields used:** `status`, `items.category`, `items.quantity`, `items.unitPrice`.

### Query logic
1. `$match` keeps completed orders only, so cancelled orders do not inflate sales.
2. `$unwind` creates one pipeline row per item in an order.
3. `$group` totals units and sales value by category.
4. `$sort` ranks categories from highest to lowest sales value.

### Results
- **Accessories:** 115 units; £46,525.00
- **Home:** 83 units; £26,757.00
- **Stationery:** 83 units; £9,474.00

**Finding and recommendation:** Accessories has the highest sales value in this sample. The sales manager can give it more visibility and review stock before promotions. This is a sales-value comparison, not a profit comparison, because product costs are not included.

## 5. Business Problem 2 — Which customers are repeat buyers and what sales value do they generate?

- **Stakeholder:** Marketing Manager
- **Decision:** Identify customers who may be suitable for a basic loyalty offer or personalised product suggestions.
- **Population:** Customers with at least two completed orders.
- **Period:** 1 January 2026 to 31 March 2026.
- **Metric:** Number of distinct completed orders and total sales value per customer.
- **Threshold:** At least 2 completed orders. This is a simple definition of a repeat buyer, not an industry benchmark.
- **Fields used:** `status`, `_id`, `customerId`, `items.quantity`, `items.unitPrice`.

### Query logic
1. `$match` keeps completed orders only.
2. `$group` collects distinct order IDs and adds item-level sales value for each customer.
3. `$project` calculates the number of completed orders and rounds sales value to two decimal places.
4. `$match` keeps customers with two or more completed orders.
5. `$sort` ranks by order count and then sales value.

### Results
- **C001:** 7 completed orders; £11,849.00
- **C002:** 7 completed orders; £9,984.00
- **C004:** 6 completed orders; £8,935.50
- **C005:** 5 completed orders; £5,820.00
- **C009:** 4 completed orders; £6,452.00
- **C012:** 4 completed orders; £5,652.50
- **C011:** 4 completed orders; £5,402.50
- **C010:** 4 completed orders; £5,336.50
- **C003:** 3 completed orders; £4,926.00
- **C008:** 3 completed orders; £4,612.00
- **C013:** 2 completed orders; £5,532.00
- **C014:** 2 completed orders; £3,727.00
- **C006:** 2 completed orders; £3,100.50
- **C015:** 2 completed orders; £594.00

**Finding and recommendation:** The customers listed above have purchased more than once during the three-month period. The marketing manager can test a small loyalty benefit or relevant product suggestions for this group, then compare their next-period purchases with the earlier period. The dataset cannot prove that a loyalty offer will cause higher spending.

## 6. Reconciliation and verification
- Cleaned orders: **60**
- Completed orders: **56**
- Cancelled orders: **4**
- Completed + cancelled = **60**, which matches the cleaned count.
- Category sales values add up to **£82,756.00**, equal to the total value of completed orders calculated from the source documents.

Run `queries/assignment2_queries.js` in MongoDB after importing `data/clean_orders.json`. The query results should match the tables above.

## 7. Limitations
1. The dataset is synthetic and small; it does not describe an actual retailer.
2. The period is only three months, so seasonal patterns cannot be established.
3. Cost and profit data are not available.
4. There is no campaign history, so the effect of loyalty offers cannot be measured.
5. The results describe the sample and should not be treated as causal findings.


## Execution note
The query files are written for MongoDB Shell (`mongosh`). The included datasets and expected results have been checked against the cleaned JSON records. Run the commands in your own MongoDB installation before submission and retain the actual shell output as execution evidence.

## Dataset generation rules
- Sixty order documents were generated with unique order IDs for the period January–March 2026.
- The sample uses fifteen customer IDs, eight products, three product categories and four city labels.
- Each order contains one to three product items; item quantities are positive integers and unit prices are non-negative GBP amounts.
- Four of the sixty orders are marked Cancelled; the remaining orders are marked Completed.
- Two deliberate data-quality examples were added to the raw file: one duplicate order ID and one order with a missing customer ID.
- The cleaned file removes those two records. A fixed random seed was used when generating the sample so the data can be reproduced from the supplied JSON files.
