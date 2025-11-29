let p = document.querySelector("h1");
const text = p.innerText;

const characters = "kalskdjflknvoihnvwemrtzpoixv";

let iterations = 0;


p.addEventListener("mouseenter",function(){

let randomText = function(){
    let str = text.split("").map(function(char, index){
        if(index<iterations) {
            return char
        }


        return characters.split("")[Math.floor(Math.random()*characters.length)]
    }).join("")
    p.innerText = str
    iterations += 0.5
    
}

setInterval(randomText, 30)
    
})



