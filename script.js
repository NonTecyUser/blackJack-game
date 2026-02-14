
let cards = document.getElementById("cards-el")
let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById("sum-el")
let player = document.getElementById("player-el")
let card=[];
let sum = 0;
let isAlive = true;
let playerEl = {
    name: ": samir",
    coin: " $ 200"
}
player.textContent="Name"+playerEl.name+" -"+ playerEl.coin

function start() {
     isAlive = true
   //   card = [randomNo(), randomNo() ];
    card[0]= randomNo();
    card[1]= randomNo();
    sum= card[0]+card[1]
    
    // Math.floor(Math.random()*13)+1,
    // Math.floor(Math.random()*13)+1
    //  sumEl.textContent ="Sum: "+sum
    //  cards.textContent = "Card: "
    //  for (let i = 0; i < card.length; i++) {
    //     cards.textContent += card[i] + " "
    // }

    
    sumEl.textContent ="Sum: "+sum
     cards.textContent = "Card: "
  
        cards.textContent += card[0] + " " + card[1]
    
     if (sum===21) 
    {
        messageEl.textContent="Congratulation you won the game"
    }
    else if(sum>21) {
        messageEl.textContent="You's sum exceed 21, Hence you lose game"
        isAlive= false
    } 
    else {
        messageEl.textContent="you can draw a card to win,To win you need card :"+ (21-sum)
    }
    for (let i=0; i<card.length-2; i++){
        card.pop()
    }
   }
    
 
    // if (sum===21) 
    // {
    //     messageEl.textContent="Congratulation you won the game"
    // }
    // else if(sum>21) {
    //     messageEl.textContent="You's sum exceed 21, Hence you lose game"
    //     isAlive= false
    // } 
    // else {
    //     messageEl.textContent="you can draw a card to play further"
    // }
   

   function calculate(){
     
     sumEl.textContent ="Sum: "+  sum
     cards.textContent = "Card: "
     for (let i = 0; i < card.length; i++) {
        cards.textContent += card[i] + " "
    }
     if (sum===21) 
    {
       
        isAlive= false
        messageEl.textContent="Congratulation you won the game"
    }
    else if(sum>21) {
        messageEl.textContent="You's sum exceed 21, Hence you lose game,you drawn a card" 
        isAlive= false
    } 
    else {
        messageEl.textContent=  messageEl.textContent="you can draw a card to win,To win you need card :"+ (21-sum)
    }
    
   }

//   function countSum() {
//     sum = 0
//      for(let i=0;i<card.length; i++){

//          sum += card[i]
//   }

 function randomNo(){
     console.log("Random Number Generated:")
    let rand = Math.floor(Math.random()*13) + 1
    if(rand===11||rand===12||rand===13) return 1
     else if(rand===1) return 11
     else return rand
 }
 

 function  newCard() {
       if(isAlive) { 

        console.log("button clicked")
        let newNo= randomNo();
             card.push(newNo)
            sum+=card[card.length-1]
       
    calculate();
}
}