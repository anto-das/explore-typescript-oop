// static hocche amon akta concept jeta diye amra function er return value k nirdisto memory theke get korte parbo. mane class er kono function er return value jotu bar e call kori na kno ager same memory thek value ta return korbe ba function ta run. alada alada veriable er jonno alada alada memory store korbe na.nichy example dilam

class Counter{
   static count:number =0;
    increment(){
        return Counter.count = Counter.count + 1;
    }
    decrement(){
        return Counter.count = Counter.count -1;
    }
}
const increment1 = new Counter();
console.log(increment1.increment())
console.log(increment1.increment())
const increment2 = new Counter();
console.log(increment2.increment())