db.createCollection("venders", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: [ "name", "age"],
            properties: {
                name:{bsonType:"string"},
                age:{bsonType:"int", minimum:18 },
            }

        }
    }
})

db.venders.insertOne({
    name:"Bob",
    age:15
})

///////////////////////////////////////////////////////////////



db.createCollection("vendors", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "age"],
      properties: {
        name: { bsonType: "string" },
        age: { bsonType: ["int", "null"] },
      },
    },
  },
});

db.createCollection("vendors", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "age"],
      properties: {
        name: { bsonType: "string" },
        age: { bsonType: "int", minimum: 18 },
      },
    },
  },
});

db.vendors.insertOne({
  name: "John",
  age: 21,
});

db.vendors.insertOne({
  age: 21,
});

db.vendors.insertOne({
  name: 454535,
  age: "gdgfgd",
});