// Lab 01 - MongoDB CRUD Operation
// Student: 22521685 - Bui Vo Duy Vu
// Course: IE213.Q21
// Run in MongoDB Compass MONGOSH or Mongo Shell.

// ============================================================
// 2.1 Create/use database MSSV-IE213
// Note: database name contains a hyphen, so use getSiblingDB.
// ============================================================
db = db.getSiblingDB("22521685-IE213");

// Optional reset for repeatable checking.
db.employees.drop();

// ============================================================
// 2.2 Insert initial employee documents
// ============================================================
db.employees.insertMany([
  { id: 1, name: { first: "John", last: "Doe" }, age: 48 },
  { id: 2, name: { first: "Jane", last: "Doe" }, age: 16 },
  { id: 3, name: { first: "Alice", last: "A" }, age: 32 },
  { id: 4, name: { first: "Bob", last: "B" }, age: 64 }
]);

// ============================================================
// 2.3 Make field id unique
// ============================================================
db.employees.createIndex({ id: 1 }, { unique: true });

// ============================================================
// 2.4 Find document with firstname John and lastname Doe
// ============================================================
print("\n[2.4] firstname = John, lastname = Doe");
printjson(db.employees.findOne({ "name.first": "John", "name.last": "Doe" }));

// ============================================================
// 2.5 Find employees whose age is greater than 30 and less than 60
// ============================================================
print("\n[2.5] age > 30 and age < 60");
db.employees.find({ age: { $gt: 30, $lt: 60 } }).forEach(printjson);

// ============================================================
// 2.6 Insert two documents, then find all documents having middle name
// ============================================================
db.employees.insertMany([
  { id: 5, name: { first: "Rooney", middle: "K", last: "A" }, age: 30 },
  { id: 6, name: { first: "Ronaldo", middle: "T", last: "B" }, age: 60 }
]);

print("\n[2.6] documents having middle name");
db.employees.find({ "name.middle": { $exists: true } }).forEach(printjson);

// ============================================================
// 2.7 Remove wrong middle names from documents that have middle name
// ============================================================
db.employees.updateMany(
  { "name.middle": { $exists: true } },
  { $unset: { "name.middle": "" } }
);

print("\n[2.7] after removing middle name");
db.employees.find({ id: { $in: [5, 6] } }).forEach(printjson);

// ============================================================
// 2.8 Add organization: "UIT" to all documents
// ============================================================
db.employees.updateMany(
  {},
  { $set: { organization: "UIT" } }
);

// ============================================================
// 2.9 Change organization of employees id 5 and 6 to "USSH"
// ============================================================
db.employees.updateMany(
  { id: { $in: [5, 6] } },
  { $set: { organization: "USSH" } }
);

// ============================================================
// 2.10 Calculate total age and average age by organization UIT and USSH
// ============================================================
print("\n[2.10] total age and average age by organization");
db.employees.aggregate([
  { $match: { organization: { $in: ["UIT", "USSH"] } } },
  {
    $group: {
      _id: "$organization",
      totalAge: { $sum: "$age" },
      averageAge: { $avg: "$age" },
      numberOfEmployees: { $sum: 1 }
    }
  },
  { $sort: { _id: 1 } }
]).forEach(printjson);

// Expected final aggregation:
// UIT: totalAge = 160, averageAge = 40, numberOfEmployees = 4
// USSH: totalAge = 90, averageAge = 45, numberOfEmployees = 2
