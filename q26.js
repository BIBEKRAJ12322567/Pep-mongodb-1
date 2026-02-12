// //user management 

// //use admin

// db.createUser({
//     user:"admin",
//     pwd:"admin",
//     roles:[{role:"root",db:"admin"}]
// }); 

// mongosh --username admin -authenticationDatabase admin

// db.createUser({
//     user:"user1",
//     pwd:"user1",
//     roles:[{role:"read",db:"lpu26a"}]
// }); 

// mongosh --username user1 -authenticationDatabase lpu26a

// db.createUser({
//     user:"user2",
//     pwd:"user2",
//     roles:[{role:"read",db:"lpu26a"}]
// });

// mongosh --username user2 -authenticationDatabase lpu26a

// db.getUsers()
// db.dropUser("user2")



// //connection string
// //mongosh "mongodb://user1:user1@localhost:27017/lpu26a"


// // 10.10.10.10-mongodb
// // mongosh "mongodb://10.10.10.10:27017"

// // mongosh "mongodb://admin:admin@10.10.10.10:27017"


// bibekrajtripathy_db_user
// Gsvb9G47sXIfn2sL

// mongodb+srv://bibekrajtripathy_db_user:Gsvb9G47sXIfn2sL@cluster0.6ivskb1.mongodb.net/?appName=Cluster0


//user management
//use admin
db.createUser({
  user: "admin",
  pwd: "admin",
  roles: [{ role: "root", db: "admin" }],
});


db.createUser({
  user: "user2",
  pwd: "user2",
  roles: [{ role: "read", db: "lpu26a" }],
});

//connection string
//mongosh "mongodb://user1:user1@localhost:27017/lpu26a"
