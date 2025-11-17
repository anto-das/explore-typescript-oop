
// instanceof guard

class Person{
    name:string;
    constructor(name:string){
        this.name =name
    }
    getSleepy(time:number){
        console.log(`${this.name} he sleep ${time} hour in a day`)
    }
}


class Student extends Person{
    constructor(name:string){
        super(name)
    }
    doStudy(time:number){
        console.log(`hi i ${this.name} . i study ${time} hour for my exam.`)
    }
}
class Teacher extends Person{
     constructor(name:string){
        super(name)
    }
    takeClass(time:number){
        console.log(`hi i am ${this.name} . i teaching my student ${time} hour for exam.`)
    }
}

// const person =new Person('ahir');
const student = new Student('x');
const teacher =new Teacher('teacher')

// function guard 

const isStudent = (student:Person) => student instanceof Student
const isTeacher = (teacher:Person) => teacher instanceof Teacher

const userInfo = (user:Person) =>{
    if(isStudent(user)){
        user.doStudy(8)
    } else if(isTeacher(user)){
        user.takeClass(4)
    } else{
        user.getSleepy(8)
    }
}

userInfo(teacher)
// userInfo()





// console.log(person,student,teacher)