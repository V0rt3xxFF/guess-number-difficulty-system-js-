import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const unknow = Math.floor(Math.random() * 21 );
const rl = readline.createInterface({ input, output });

var response = ''
var i = 0

while (response != unknow){
    i++
    console.log("Choisissez un nombre entre 0 et 20 \n");
    var response = await rl.question("?",);

    if (response > unknow){
        console.log("C'est -");
    }
    else{
        console.log("C'est +");
    }
}
console.log("Bien jouer le nombre etait bien ", unknow, " et vous avez reussi en ", i, " essais")




