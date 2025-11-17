class Animal{
    name:string;
    species:string;
    sound:string;
    constructor(name:string,
        species:string,
        sound:string){
        this.name=name;
        this.species=species;
        this.sound = sound;
    }

    makeSound(){
        console.log(`${this.name} is making sound ${this.sound}`)
    }

}


const dog = new Animal('dogesh vhai','dog','ghew ghew')

console.log(dog.name)
dog.makeSound()