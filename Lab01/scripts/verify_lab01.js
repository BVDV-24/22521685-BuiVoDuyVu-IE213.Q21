// Verification script for Lab 01 final state.
// Run after scripts/mongosh_lab01.js.

db = db.getSiblingDB("22521685-IE213");

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(message + " | expected=" + expected + ", actual=" + actual);
  }
  print("PASS - " + message);
}

assertEqual(db.employees.countDocuments(), 6, "employees collection has 6 documents");
assertEqual(db.employees.countDocuments({ "name.first": "John", "name.last": "Doe" }), 1, "John Doe query returns 1 document");
assertEqual(db.employees.countDocuments({ age: { $gt: 30, $lt: 60 } }), 2, "age > 30 and age < 60 returns 2 documents");
assertEqual(db.employees.countDocuments({ "name.middle": { $exists: true } }), 0, "middle names were removed");
assertEqual(db.employees.countDocuments({ organization: "UIT" }), 4, "UIT has 4 employees");
assertEqual(db.employees.countDocuments({ organization: "USSH" }), 2, "USSH has 2 employees");

const agg = db.employees.aggregate([
  { $group: { _id: "$organization", totalAge: { $sum: "$age" }, averageAge: { $avg: "$age" }, count: { $sum: 1 } } }
]).toArray();
printjson(agg);
print("All verification checks passed.");
