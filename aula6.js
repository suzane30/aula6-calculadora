let readline =  require('readline-sync')
let nome =readline.question("Qual é o seu nome: ")

switch(nome){
    case "Suzy":
        console.log("o seu nome é Suzy")
        break;
     case "suzy":
         console.log("eu to aqui")
        break;
     case "SUZY":
            console.log("EU TO AQUI!")
            break;  
     default:
            console.log("eu n conheço")


}