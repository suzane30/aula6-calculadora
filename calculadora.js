let readline =  require('readline-sync')
let nun1 = Number(readline.question("Qual o primeiro numero: "))
let nun2 =Number(readline.question("Qual e o segundo numero: "))
let op =readline.question("Escolha a operacao desejada")

switch(op){
    case "+":
        console.log(nun1+nun2)
        break;
    case "-":
        console.log(nun1-nun2)
        break;
    case "*":
        console.log(nun1*nun2)
        break;
    case "/":
        console.log(nun1/nun2)
        break;
    default:
        console.log ("Operacao Invalida!")
        break;

        
}