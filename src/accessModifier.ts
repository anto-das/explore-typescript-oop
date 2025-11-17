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
    public add (balance:number){
        this.userBalance = this.userBalance + balance;
    }
}

class AntoBankAccount extends BankAccount{
    test(){
        this.userBalance
    }
}

const bankAccount = new BankAccount(21,'what',20)
console.log(bankAccount)
bankAccount.add(80)
console.log(bankAccount)
console.log(new AntoBankAccount(2,'anto',300))