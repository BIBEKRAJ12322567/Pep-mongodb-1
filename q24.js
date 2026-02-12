//loged into replica set
//created hdfcbank database
// inserted data into accounts collection

const session = db.getMongo().startSession()

session.startTransaction()

var custCollection = session.getDatabase("hdfcbank").customers

custCollection.updateOne({_id:"c1"},{$inc:{balance:-100}})


custCollection.updateOne({_id:"c2"},{$inc:{balance:100}})

session.commitTransaction()

session.endSession()

// db.custCollection.find() --- IGNORE ---



session.abortTransaction() // to rollback the transaction
session.endSession()



db.courses.aggregate([
    {$lookup:{
        from:"modules",
        let:{courseId:"$_id"},
        pipeline:[
            {$match:{$expr:{$eq:["$courseId","$$courseId"]}}},
            
            {$lookup:{
                from:"lessons",
                let:{moduleId:"$_id"},
                pipeline:[

                ],
                as:"lessons"
            }}
        ],
        as:"modules"
    }}
])