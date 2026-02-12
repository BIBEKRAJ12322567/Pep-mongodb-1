//create folder dbshards

//create folders conf, confr, s1,s1r,s2,s2r
//inside dbshards folder

//Note: these 6 folders represent servers
//located in 6 diffeerent locations or countries

//mongod --configsvr --replSet cf --dbpath "C:\Users\bibek\Desktop\dbshards\conf" --port 27018
//mongod --configsvr --replSet cf --dbpath "C:\Users\bibek\Desktop\dbshards\confr" --port 27019

//mongosh --port 27018
rs.initiate({
    _id:"cf",
    members:[
        {_id:0,host:"127.0.0.1:27018"},
        {_id:1,host:"127.0.0.1:27019"}
    ],
});

//rs.config()
//rs.status()

//mongod --shardsvr --replSet s1 --dbpath "C:\Users\bibek\Desktop\dbshards\s1" --port 27020
//mongod --shardsvr --replSet s1 --dbpath "C:\Users\bibek\Desktop\dbshards\s1r" --port 27021

//mongosh --port 27020
rs.initiate({
    _id:"s1",
    members:[
        {_id:0,host:"127.0.0.1:27020"},
        {_id:1,host:"127.0.0.1:27021"}
    ],
});

//rs.config()
//rs.status()

//mongod --shardsvr --replSet s2 --dbpath "C:\Users\bibek\Desktop\dbshards\s2" --port 27022
//mongod --shardsvr --replSet s2 --dbpath "C:\Users\bibek\Desktop\dbshards\s2r" --port 27023

//mongosh --port 27022

rs.initiate({
    _id:"s2",
    members:[
        {_id:0,host:"127.0.0.1:27022"},
        {_id:1,host:"127.0.0.1:27023"}
    ],
});

//rs.config()
//rs.status()


//mongos --configdb cf/127.0.0.1:27018,127.0.0.1:27019 --port 27050


//mongosh --port 27050

sh.addShard("s1/127.0.0.1:27020,127.0.0.1:27021")
sh.addShard("s2/127.0.0.1:27022,127.0.0.1:27023")

sh.status()

//use icici

sh.enableSharding("icici")
sh.shardCollection("icici.customers",{_id:1})
sh.getShardedDataDistribution()
//show collections

db.customers.find()

// db.customers.insertOne({_id:"1",name:"customer1"})

for(let i=1;i<=10000;i++){
    db.customers.insertOne({_id:i,name:"customer"+i})
}

// for(let i=20001;i<=30000;i++){
//     db.customers.insertOne({_id:i,name:"customer"+i})
// }

// for(let i=30001;i<=50000;i++){
//     db.customers.insertOne({_id:i,name:"customer"+i})
// }
// for(let i=50001;i<=100000;i++){
//     db.customers.insertOne({_id:i,name:"customer"+i})
//}

sh.countedDataDistribution()


//use config
db.settings.updateOne(
  { _id: "chunksize" },
  { $set: { value: 1 } },
  { upsert: true }
)