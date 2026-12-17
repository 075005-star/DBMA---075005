// Assignment 2 — MongoDB aggregation queries
// Import clean_orders.json into a collection named orders using the command
// in README.md. Then run this file in mongosh.

use dbms_assignment2;

// PROBLEM 1: Which product categories generate the highest sales value?
// Business use: Sales manager decides which categories deserve more shelf space
// and promotional attention. Only completed orders are included.
db.orders.aggregate([
  { $match: { status: "Completed" } },
  { $unwind: "$items" },
  { $group: {
      _id: "$items.category",
      unitsSold: { $sum: "$items.quantity" },
      salesValue: { $sum: { $multiply: ["$items.quantity", "$items.unitPrice"] } }
  }},
  { $sort: { salesValue: -1 } }
]);

// PROBLEM 2: Which customers are repeat buyers and how much sales value do they generate?
// Business use: Marketing manager can prioritise simple loyalty offers for customers
// who have placed at least two completed orders in the dataset period.
db.orders.aggregate([
  { $match: { status: "Completed" } },
  { $unwind: "$items" },
  { $group: {
      _id: "$customerId",
      orderIds: { $addToSet: "$_id" },
      salesValue: { $sum: { $multiply: ["$items.quantity", "$items.unitPrice"] } }
  }},
  { $project: {
      customerId: "$_id",
      completedOrders: { $size: "$orderIds" },
      salesValue: { $round: ["$salesValue", 2] }
  }},
  { $match: { completedOrders: { $gte: 2 } } },
  { $sort: { completedOrders: -1, salesValue: -1 } }
]);

// DATA RECONCILIATION CHECKS
db.orders.countDocuments({});
db.orders.countDocuments({ status: "Completed" });
db.orders.countDocuments({ status: "Cancelled" });
