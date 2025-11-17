// polymorphism k object oriented programming er second plilar bola hoy. polymorphism molotu class call er different bede alada alada output diye thake. parent class k poribortone na kore child class er vitore noton man return kora jay. nichy example dea holo


class Sleep{
    getSleep(){
       return console.log('hello i a normal human. i sleep 8 hour for my better health')
    }
}

class Student extends Sleep{
    getSleep(){
      return  console.log('hello i am a student.i sleep 6 hour.')
    }
}

class Developer extends Sleep{
    getSleep() {
       return console.log('hello everyone i develop i sleep 4 hour.')
    }
}

const getSleepingHour = (child:Sleep) =>{
   return child.getSleep()
}

const sleep1 = new Sleep();
const sleep2 = new Student();
const sleep3 = new Developer();

class Vehicle {
    makeSound(){
        return ('Generic vehicle sound')
    }
}

class Car extends Vehicle{
    makeSound(){
        return ('Car honks')
    }
}
class Bike extends Vehicle{
    makeSound(){
        return ('Bike rings')
    }
}
class Truck extends Vehicle{
    makeSound(){
        return ('Truck horn')
    }
}

const getVehicleSound = (vehicle:Vehicle[]) =>{
   vehicle.forEach(item =>{
    console.log(item.makeSound())
   })
}

//  getVehicleSound([new Vehicle(),new Car(),new Bike(),new Truck()]);

// sound.forEach(vehicle =>{
//     console.log(vehicle.makeSound())
// })


class Shape{
    getArea(){
        return 0;
    }
}


class Circle extends Shape{
    radius:number;
    constructor(radius:number){
        super()
        this.radius=radius;
    }
    getArea(): number {
        return (Math.PI*this.radius*this.radius)
    }
}

const  getAreaFunc = (value:Shape) =>{
    return value.getArea()
}

const shape1 = new Shape();
const shape2 = new Circle(3);

console.log(getAreaFunc(shape2))