db.employees.find(
    {location: "FL"}
)

db.employees.updateOne(
    {email:"mike@gmail.com"},
    {$push:{location: "AZ"}}
)

// db.employees.updateOne(
//     {email:"mike@gmail.com"},
//     {$pop:{location: 1}}
// )


//create a new field skills and add python as array
// db.employees.updateMany(
//     {},
//     {$push:{skills:"Python"}}
// )

// db.employees.updateMany(
//     {},
//     {$push:{skills:"Java"}}
// )

db.employees.updateMany(
    {email:"cathy@gmail.com"},
    {$push:{skills:".NET"}}
)

db.employees.updateMany(
    {email:"cathy@gmail.com"},
    {$push:{skills:"python"}}
)

// db.employees.updateMany(
//     {email:"cathy@gmail.com"},
//     {$pop:{skills:1}}
// ) -> to remove last value from array

// db.employees.updateMany(
//     {email:"cathy@gmail.com"},
//     {$addToSet:{skills:"Java"}}
// )-> to add value if not present in array


// db.employees.updateMany(
//     {email:"cathy@gmail.com"},
//     {$pull:{skills:"Java"}}
// ) -> to remove same value from array