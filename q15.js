db.employees.aggregate(
    [
        {$project:{_id:0,
            name:1,
            salary:1,
        grade:{
            $cond:[{$gt:["$salary",4000]},"Grade A","Grade B"]
        }
    }}
    ]
)

db.employees.aggregate(
    [
        {
            $project:{
                _id:0,
                name:1,
                salary:1,
                grade:{
                    $cond:[{$gt:["$salary",4000]},"Grade A","Grade B"]
                }
            }
        }
    ]
)


db.employees.aggregate(
    [
        {$project:{
            _id:0,
            name:1,
            salary:1,
            grade:{
                $cond:{
                    if:{$gt:["$salary",4000]},
                    then:"Grade A",
                    else:"Grade B",
                }

            }
        }}
    ]
)



db.employees.aggregate(
    [
        {$project:{
            _id:0,
            name:1,
            salary:1,
            grade:{
                $switch:{
                    branches:[
                        {case:{$gt:["$salary",4500]},then:"Grade A"},
                        {case:{$gt: ["$salary",3000]},then:"Grade B"},
                    ],
                    default:"Grade C"
                }
            }
            
        }}
    ]
)


db.orders.insertOne({
    empid: ObjectId('698033fee4f017b7fa628ca1'),
    product:"mouse",
    orderValue:1000
})

db.orders.insertOne({
    empid:  ObjectId('6980384de4f017b7fa628ca3'),
    product:"Desktop",
    orderValue:21000
})

