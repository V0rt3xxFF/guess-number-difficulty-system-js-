import readline from 'node:readline/promises';
import { exit, stdin as input, stdout as output } from 'node:process';
import { diff } from 'node:util';


const rl = readline.createInterface({ input, output });


var response = ''
var i = 0
var difficulty = await rl.question("Quelle difficulte voulez vous choisir?\nE = Easy\nN = Normal\nH = Hard\n\n")

if (difficulty != "H" && difficulty != "N" && difficulty != "E"){
    while (difficulty != "H" && difficulty != "N" && difficulty != "E"){
        console.log("Choisissez une difficulte valable\n")
        var difficulty = await rl.question("Quelle difficulte voulez vous choisir?\nE = Easy\nN = Normal\nH = Hard\n\n")
    }
}

if(difficulty == "E"){
    var unknow = Math.floor(Math.random() * 21 );
    while (response != unknow){
        i++
        console.log("Choisissez un nombre entre 0 et 20 \n");
        var response = Number( await rl.question("?"));

        if (response > unknow){
            console.log("C'est -");
        }
        else{
            console.log("C'est +");
        }
    }
}

else if(difficulty == "N"){
    var unknow = Math.floor(Math.random() * 51 );
    while (response != unknow){
        i++
        console.log("Choisissez un nombre entre 0 et 50 \n");
        var response = Number( await rl.question("?"));

        if (response > unknow){
            console.log("C'est -");
        }
        else{
            console.log("C'est +");
        }
    }
}

else if(difficulty == "H"){
    var unknow = Math.floor(Math.random() * 101 );
    while (response != unknow){
        i++
        console.log("Choisissez un nombre entre 0 et 100 \n");
        var response = Number( await rl.question("?"));

        if (response > unknow){
            console.log("C'est -");
        }
        else{
            console.log("C'est +");
        }
    }
}
console.log("Bien jouer le nombre etait bien ", unknow, " et vous avez reussi en ", i, " essais")
process.exit();




