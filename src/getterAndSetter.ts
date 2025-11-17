// getter and setter akta chotu but mojar jinish for object oriented programming er. kono class theke kono property k amr jemon dot notation er maddome get peye thaki getter and setter use kora amra class er vitore thaka functional kaj gula k property er motu dot notaion diye pete parbo. kono kichu set ba get korar jonno amader function call korte hobe naa jodi amra setter and getter use kori keyword gula hocchy set for setter get for getter.


// access modifier hocchy class er vitore thaka kono element ba properties k nijer proyjon onojai private readOnly ba protected kora. private mean hocchy oi property ta shodu oi class er vitorei use kora this.property name class er vaire ata use kora jabe naa. je property te readonly mention kora thakbe oita kebol read kora jabe change kora jabe naa. protected means parent class er jeii child class gula thakbe oi gula oi property ta access korte parbe. ei sob kichu nichy example shoho dekhano holo.


class BankAccount {
   readonly id:number;
    name:string;
   protected userBalance:number
    constructor(id:number,name:string,userBalance:number){
        this.id=id;
        this.name=name;
        this.userBalance=userBalance
    }
   set add (balance:number){
        this.userBalance = this.userBalance + balance;
    }
    get getBalance(){
        return this.userBalance
    }
}

class AntoBankAccount extends BankAccount{
    get test(){
        return this.userBalance
    }
}

const bankAccount = new BankAccount(21,'what',20)
// console.log(bankAccount)
// bankAccount.add(80)
// console.log(bankAccount)
// console.log(new AntoBankAccount(2,'anto',300))

const antorBank = new AntoBankAccount(23,'anto',0)

antorBank.add = 40;
bankAccount.add=300;

console.log(antorBank.test,bankAccount.getBalance)
