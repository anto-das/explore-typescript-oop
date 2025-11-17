// inheritance hocche oop er most important role gular akta jake object oriented programming er first pillar bola hoy. ei inheritance method er maddome amr akta existing class er opor base kore arekta new akta class create korte parbo. oi existing class er field gula soho and jodi amra alada alada class er jonno unique kono property add korte chaii tahole parent class k extends super keyword diye oi parent class property gula send kore use korte parbo.


class Person {
    name:string;
    age:number;
    address:string;
    role:string
    constructor(name:string,age:number,address:string,role:string){
        this.name=name;
        this.age=age;
        this.address=address;
        this.role=role
    }
    myRole(time?:number){
        console.log(`hello everyone i am mr ${this.name}. my role is ${this.role}.i do my role work ${time} hour.`)
    }
}

class Teacher extends Person {
    instituteName:string;
    isPrinciple:boolean;
    constructor(name:string,
        age:number,
        address:string,
        role:string,
        instituteName:string,
        isPrinciple:boolean    
    ){
        super(name,age,address,role,)
        this.instituteName=instituteName;
        this.isPrinciple = isPrinciple
    }
    // myRole(time:number){
    //     console.log(`hello everyone i am mr ${this.name}. my role is ${this.role}.i do my role work ${time} hour.`)
    // }
}

class Student extends Person{
    playingTime(time:number){
        console.log(`i playing football ${time} hour in a day`)
    }
}

const student = new Student('denny',22,'bangladesh','student')
const teacher = new Teacher('atom',49,'bangladesh','teacher','MUPI',true)
console.log(student)
console.log(teacher)
