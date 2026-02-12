db.employees.find({
    name:"John Smith"

})

db.employees.find({
    name:{$regex:"john", $options:"i"}
}) //case insensitive search


db.employees.find({
    name:{$regex:"^m", $options:"i"}
}) //names starting with m

db.employees.find({
    name:{$regex:"h$", $options:"i"}
}) //names ending with h