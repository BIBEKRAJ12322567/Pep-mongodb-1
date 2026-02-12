//how to join collections


db.orders.aggregate(
    [
        {$project:{
            _id:0,
            empid:1,
            orderValue:1
        }
        
        }
    ]
)


//orders to employees
db.orders.aggregate(
    [
        {$lookup:{
            from:"employees",
            localField:"empid",
            foreignField:"_id",
            as:"users"
        }}
    ]
)  


//employees to orders

db.employees.aggregate(
    [
        {$lookup:{
            from:"orders",
            localField:"_id",
            foreignField:"empid",
            as:"orders"
        }},

        {$unwind:"$orders"},
        {$project:{
            name:1,
            orders:1
        }}
    ])



db.employees.aggregate(
    [
        {$lookup:{
            from:"orders",
            localField:"_id",
            foreignField:"empid",
            as:"orders"
        }},

        {$unwind:"$orders"},
        {$project:{
            name:1,
            product:"$orders.product",
            orderValue:"$orders.orderValue"
        }}
    ])



db.employees.aggregate(
    [
        {$lookup:{
            from:"orders",
            let: {uid:"$_id"},
            pipeline:[{
                $match:{
                    $expr:{$eq:["$empid","$$uid"]}
                }
            }],
            as:"orders"

        }}
    ]
)



db.employees.aggregate(
    [
        {$lookup:{
            from:"orders",
            let: {uid:"$_id"},
            pipeline:[{
                $match:{
                    $expr:{$eq:["$empid","$$uid"]}
                }
            }],
            as:"orders"

        }},
        {$project:{
            name:1,
            product:"$orders.product",
            orderValue:"$orders.orderValue"
        

        }}
    ]
)


db.employees.aggregate(
    [
        {$lookup:{
            from:"orders",
            let: {uid:"$_id"},
            pipeline:[{
                $match:{
                    $expr:{$eq:["$empid","$$uid"]}
                }
            }],
            as:"orders"

        }},
        {$unwind:"$orders"},
        {$project:{
            name:1,
            product:"$orders.product",
            orderValue:"$orders.orderValue"
        

        }}
    ]
)




db.employees.aggregate([
  {
    $lookup: {
      from: "orders",
      let: { uid: "$_id" },
      pipeline: [
        {
          $match: {
            $expr: { $eq: ["$empid", "$$uid"] },
          },
        },
        {
          $project: {
            _id: 0,
            empid: 1,
            product: 1,
            orderValue: 1,
          },
        },
      ],
      as: "orders",
    },
  },
]);



//create another collection named empdetails in which  store city and state 
// and join all 3 collections
// take name from  employees ,take city and state from  empdetails and take products and orderValue from orders collection  