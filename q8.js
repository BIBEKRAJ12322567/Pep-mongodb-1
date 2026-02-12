// db.employees.find(
//     {department: {$in: ["HR","IT"]}}
// );

// db.employees.updateOne(
//     {email:"mike@gmail.com"},
//     {$set: {department: "Admin"}}
// )


//  db.employees.find(
//      {department: {$nin: ["HR","IT"]}}
//  );

//  db.createCollection("students") ->to create collection without document

// db.students.renameCollection("mystudents") -> to rename collection

//db.mystudents.drop() -> to delete collection

db.dropDatabase("lpu26b")