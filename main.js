class Car {
    #carfax

    constructor(volume, type, color, mileage, manufacture, carfax) {
        this.volume = volume
        this.type = type
        this.color = color
        this.mileage = mileage
        this.manufacture = manufacture
        this.#carfax = carfax
    }

    getInfo() {
        return `Машина: ${this.type}, цвет: ${this.color}, год: ${this.manufacture}`
    }

    drive(km) {
        this.mileage += km
    }

    repaint(newColor) {
        this.color = newColor
    }

    getCarfax() {
        return this.#carfax ? "Битая" : "Не битая"
    }
}


class SUV extends Car {
    constructor(volume, type, color, mileage, manufacture, carfax, is4x4) {
        super(volume, type, color, mileage, manufacture, carfax)
        this.is4x4 = is4x4
    }

   
    getInfo() {
        return `SUV: ${this.type}, полный привод: ${this.is4x4 ? "да" : "нет"}`
    }
}



const lexsusEs300 = new Car(
    2.5,
    "sedan",
    "darkbrown",
    89999,
    2017,
    false
)


const toyota4Runner = new SUV(
    3.5,
    "Jeep",
    "darkbrown",
    45000,
    2020,
    true,
    true
)


const bmwX5 = new SUV(
    3.0,
    "BMW",
    "black",
    60000,
    2019,
    false,
    true
)




console.log(lexsusEs300.getInfo())
console.log(lexsusEs300.getCarfax())

lexsusEs300.drive(500)
lexsusEs300.repaint("black")

console.log(lexsusEs300.mileage)
console.log(lexsusEs300.color)

console.log("------------")

console.log(toyota4Runner.getInfo()) 
console.log(toyota4Runner.getCarfax())

console.log("------------")

console.log(bmwX5.getInfo())