// abstraction k bola hoy thake object oriented programming er 3rd pilar. abstraction method ta hocchy oproyjoniyo jinis ba details k lukeiye rekhe proyjoniyo jinis k class er maddome dekhano. that means internal type ba idea ta lukano thakbe. ata normaly dui vhabe kora jay akta interface use kore arekta abstract class method use kore. nichy e shob kichu example shoho dekhano holo.

// 1 st method interface use kore


//  interface Media{
//     play():void;
//     pause():void;
//     change():void;
//  }


//  class MusicPlayer implements Media{
//     play(){
//         console.log(`'music on enjoy yourself....'`)
//     }
//     pause(): void {
//         console.log(`'music stopped....`)
//     }
//     change(): void {
//         console.log('change the music...')
//     }
//  }


 // create instance

// const player = new MusicPlayer();
// player.play()


// 2nd method abstract class method 

 abstract class MediaPlayer {
    // name:string;
    // constructor(name:string){
    //     this.name=name
    // }
   abstract play():void;
   abstract pause():void;
  abstract  change():void;
}


class Music extends MediaPlayer{
    play(): void {
        console.log('gan bajao')
    }
    pause(): void {
        console.log('gan bondo')
    }
    change(): void {
        console.log('gan paltao')
    }
}

const music = new Music();

music.change()