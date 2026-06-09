var laptop = {
    name : "apple",
    model : "M3",
    size :13
}
console.log(laptop.name)

//another mothod

var laptop1 = {
    "company name" : "apple",
    model : "M3",
    size :13
}
console.log(laptop1["company name"])

laptop.model = "M4"
Object.freeze(laptop)

console.log(laptop)


//destructuring of a object
var {model : model2} = laptop
console.log(laptop.model2)