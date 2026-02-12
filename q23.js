//create foulder named mongo-replica
//create foldera -usa,uk,india
//inside mongo-replica folder


// mongod -replSet rs1 --dbpath "C:\Users\bibek\Desktop\mongo-replica\usa" --port 27018
// mongod -replSet rs1 --dbpath "C:\Users\bibek\Desktop\mongo-replica\uk" --port 27019
// mongod -replSet rs1 --dbpath "C:\Users\bibek\Desktop\mongo-replica\india" --port 27020

//mongosh --port 27018

rs.initiate({
    _id:"rs1",
    members:[
        {_id:0,host:"127.0.0.1:27018"},
        {_id:1,host:"127.0.0.1:27019"},
        {_id:2,host:"127.0.0.1:27020"}
    ]
})

//rs.config()

//rs.status()




//new tab
//mongosh "mongodb://127.0.0.1:27018,127.0.0.1:27019,127.0.0.1:27020/?replicaSet=rs1"

//use mydatabase

///db.users.insertOne({name:"Sumanth",age:21})

// mongosh --port 27019
// db.getMongo().setReadPref("secondary")
//use mydatabase
db.users.find()



//db.shutdownServer()
// to start the shutdown server again we will use 
// mongod -replSet rs1 --dbpath "C:\Users\bibek\Desktop\mongo-replica\usa" --port 27018
//(but it will be a secondary server now)


//db.users.countDocuments() 

for(let i=0;i<100;i++){
    db.users.insertOne({name:"user"+i,age:21})
}