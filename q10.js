// db.employees.findOne(
//     {email:"brian@gmail.com"}
// )

// db.employees.find(
//     {email:"brian@gmail.com"}
    
// ).explain("executionStats");
//  => to check performance of query

//db.employees.createIndex({"email":1}) 
// => to create index on email field        


db.employees.dropIndex("email_1")
// => to delete index on email field


// db.employees.find(
//     {},{_id:0,name:1}).sort({name:1})


    db.employees.insertOne(
        {name:"cathy"}
    )

    db.employees.find({},{_id:0,name:1}).collation({localle:'en',strength:2}).sort({name:1})
