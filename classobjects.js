class Laptop{
    constructor(name, model, size){
        this.name = name,
        this.model = model,
        this.size = size
    }
}
var Laptop1 = new Laptop("mac", "m2", 14)

console.log(Laptop1)

var Laptop2 = new Laptop("hp", "apec", 13)

console.log(Laptop2)


console.log(typeof(Laptop1))