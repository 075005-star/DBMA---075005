# Assignment 2 — Verified Results from the Cleaned Synthetic Dataset

**Dataset period:** 1 January 2026 to 31 March 2026  
**Records:** 60 orders after cleaning; 56 completed and 4 cancelled.  
**Total sales value from completed orders:** £82,756.00 (synthetic dataset uses GBP only to keep the example consistent).

## Problem 1 — Sales value by product category

| Category | Units sold | Sales value (£) |
|---|---:|---:|
| Accessories | 115 | 46,525.00 |
| Home | 83 | 26,757.00 |
| Stationery | 83 | 9,474.00 |

**Interpretation:** The category with the highest sales value is the strongest contributor in this sample. The sales manager can give this category more visibility and check stock availability before running promotions. Sales value alone does not prove profit because product costs are not included.

## Problem 2 — Repeat customers

| Customer ID | Completed orders | Sales value (£) |
|---|---:|---:|
| C001 | 7 | 11,849.00 |
| C002 | 7 | 9,984.00 |
| C004 | 6 | 8,935.50 |
| C005 | 5 | 5,820.00 |
| C009 | 4 | 6,452.00 |
| C012 | 4 | 5,652.50 |
| C011 | 4 | 5,402.50 |
| C010 | 4 | 5,336.50 |
| C003 | 3 | 4,926.00 |
| C008 | 3 | 4,612.00 |
| C013 | 2 | 5,532.00 |
| C014 | 2 | 3,727.00 |
| C006 | 2 | 3,100.50 |
| C015 | 2 | 594.00 |

**Interpretation:** Customers with two or more completed orders are repeat buyers in this three-month sample. The marketing manager can test a modest loyalty offer or personalised product suggestions for this group. This does not prove that an offer will increase future purchases; the effect would need to be checked after the campaign.

## Reconciliation

- Cleaned order documents: **{total_orders}**
- Completed orders: **{completed_n}**
- Cancelled orders: **{cancelled_n}**
- Completed + cancelled: **{completed_n + cancelled_n}**, equal to the cleaned order count.
- The sales value in Problem 1 is the sum of category sales values and matches the total completed-order sales value: **£{total_sales:,.2f}**.

## Limitations

1. The data is synthetic and created for this assignment; it does not represent a real retailer.
2. The sample covers only three months and 15 customer IDs.
3. Costs, profit margins, discounts at invoice level and marketing campaign history are not available.
4. Results support basic operational decisions only; they should not be generalised to a real business.
