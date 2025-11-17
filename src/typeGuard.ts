// type guard

// in guard

const add =(num1:number | string,num2: number | string) : number | string =>{
    if(typeof num1 ==='number' && typeof num2 ==='number'){
        return num1 + num2
    } else{
        return num1.toString() + num1.toString()
    }
}

// console.log(add(2,2))

type User={
    name:string;
}

type Admin ={
    name:string;
    role:'admin'
}

const checkInfo = (user:Admin | User) =>{
    if('role' in user){
        console.log(`${user.name} has ${user.role}`)
    } else{
        console.log(`this is ${user.name}`)
    }
}

checkInfo({name:'damn',role:'admin'})