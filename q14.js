db.employees.find(
    {},
    {name:1,department:1}
)

db.employees.find(
    {},
    {name:1,dept:"$department"}
)


db.users.insertOne(
    {
        name:"Brian",
        age:20,
        address:{addr1:"50 street1", city: "Jax", state: "FL"}


    }
)


db.users.insertOne(
    {
        name:"Ria",
        age:21,
        address:{addr1:"25 Dr lane", city: "Jax", state: "FL"}


    }
)

// db.users.find(
//     {},
//     {name:1,age:1,"address.city":1 }
// );

db.users.find(
    {},
    {name:1,age:1,city:"address.city" }
);


db.users.find(
    {},
    {name:1,age:1,city:"$address.city",state:"$address.state"  }
);

//add skills array for all users
//and populate java,Python

db.users.updateMany(
  {},
  {$set: {skills:["Java","Python"]}}    
)


db.users.updateOne(
    {name:"Ria"},
    {$addToSet: {skills:".NET"}}
)


db.users.find(
    {},
    {name:1,skills:1}
)

db.users.find(
    {},
    {_id:0,name:1,skills:1}
)


db.users.aggregate(
    [
        {$project:{_id:0,name:1,skills:1}},
        {$unwind:"$skills"}
    ]
)   