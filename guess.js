import readline from 'node:readline/promises';
import { exit, stdin as input, stdout as output } from 'node:process';


const rl = readline.createInterface({ input, output });

//Guess Number
var tries = 0
var erreur = 3
var response = ''
var i = 0

//Pierre, Feuille, Ciseaux
var user = ''
var bot = ''
let choix = ["Pierre", "Feuille", "Ciseaux"];

//Jeux de des
var firstdes = 0
var seconddes = 0
var BOT = 0
var tab = []


console.log("Bienvenue dans la selection de mini jeux")
console.log("Choisissez un mini jeux!\n")
console.log("1 = GUESS NUMBER\n2 = Pierre, Feuille, Ciseaux\n3 = Jeux de des")
var game = await rl.question("Quelle jeux voulez vous choisir?(1, 2 ou 3)\n\n")


//Guess Number
if (game == 1){
    console.log("Bienvenue dans le Guess Number")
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
            var response = Number( await rl.question("?\n"));

            if (response >= 0 && response <= 20){
                if (response > unknow){
                    console.log("C'est -");
                }
                else{
                    console.log("C'est +");
                }
            }

            else{
                if (response < 0 || response > 20){
                    tries++
                    erreur=erreur-1
                    console.log("Choisissez un nombre dans la bonne plage de nombre si vous continuez ",erreur, " fois vous serez ejecter du prgrm");

                if (tries === 3){
                    console.log ("Je t'avais prevenu")
                    process.exit();
                }
                }
            }
        }
    }

    else if(difficulty == "N"){
        var unknow = Math.floor(Math.random() * 51 );
        while (response != unknow){
            i++
            console.log("Choisissez un nombre entre 0 et 50 \n");
            var response = Number( await rl.question("?\n"));

            if (response >= 0 && response <= 50){
                if (response > unknow){
                    console.log("C'est -");
                }
                else{
                    console.log("C'est +");
                }
            }

            else{
                if (response < 0 || response > 50){
                    tries++
                    erreur=erreur-1
                    console.log("Choisissez un nombre dans la bonne plage de nombre si vous continuez ",erreur, " fois vous serez ejecter du prgrm");

                if (tries === 3){
                    console.log ("Je t'avais prevenu")
                    process.exit();
                }
                }
            }
        }
    }

    else if(difficulty == "H"){
        var unknow = Math.floor(Math.random() * 101 );
        while (response != unknow){
            i++
            console.log("Choisissez un nombre entre 0 et 100 \n");
            var response = Number( await rl.question("?\n"));

            if (response >= 0 && response <= 100){
                if (response > unknow){
                    console.log("C'est -");
                }
                else{
                    console.log("C'est +");
                }
            }

            else{
                if (response < 0 || response > 100){
                    tries++
                    erreur=erreur-1
                    console.log("Choisissez un nombre dans la bonne plage de nombre si vous continuez ",erreur, " fois vous serez ejecter du prgrm");

                if (tries === 3){
                    console.log ("Je t'avais prevenu")
                    process.exit();
                }
                }
            }
        }
    }
    console.log("Bien jouer le nombre etait bien ", unknow, " et vous avez reussi en ", i, " essais")
    process.exit();
}


//Pierre, Feuille, Ciseaux
else if (game == 2){
    console.log("Bienvenue dans le pierre, feuille, ciseaux")
    var user = Number(await rl.question("Choisissez entre pierre, feuille ou ciseaux (0 = pierre 1 = feuille 2 = ciseaux)\n"));

    if (user == 0){
        var user = "pierre"
    }
    else if (user == 1){
        var user = "feuille"
    }
    else if (user == 2){
        var user = "ciseaux"
    }
    
    let random = Math.floor(Math.random() * choix.length);

    let ordinateur = choix[random];

    if (user == 'pierre' || user == 'feuille' || user == 'ciseaux'){
        if (user == 'pierre' && ordinateur == choix[2]){
            console.log("Choix du bot = ", ordinateur);
            console.log("Votre choix = ", user);
            console.log("Bien jouer!!")
            process.exit();
        }

        else if (user == 'feuille' && ordinateur == choix[0]){
            console.log("Choix du bot = ", ordinateur);
            console.log("Votre choix = ", user);
            console.log("Bien jouer!!")
            process.exit();
        }

        else if (user == 'ciseaux' && ordinateur == choix[1]){
            console.log("Choix du bot = ", ordinateur);
            console.log("Votre choix = ", user);
            console.log("Bien jouer!!")
            process.exit();
        }

        else if (user == 'pierre' && ordinateur == choix[1]){
            console.log("Choix du bot = ", ordinateur);
            console.log("Votre choix = ", user);
            console.log("Vous avez perdus!!")
            process.exit();
        }

        else if (user == 'feuille' && ordinateur == choix[2]){
            console.log("Choix du bot = ", ordinateur);
            console.log("Votre choix = ", user);
            console.log("Vous avez perdus!!")
            process.exit();
        }

        else if (user == 'ciseaux' && ordinateur == choix[0]){
            console.log("Choix du bot = ", ordinateur);
            console.log("Votre choix = ", user);
            console.log("Vous avez perdus!!")
            process.exit();
        }

        else if (user == 'pierre' && ordinateur == choix[0]){
            console.log("Choix du bot = ", ordinateur);
            console.log("Votre choix = ", user);
            console.log("Vous etes egalite")
            process.exit();
        }

        else if (user == 'feuille' && ordinateur == choix[1]){
            console.log("Choix du bot = ", ordinateur);
            console.log("Votre choix = ", user);
            console.log("Vous etes egalite")
            process.exit();
        }

        else if (user == 'ciseaux' && ordinateur == choix[2]){
            console.log("Choix du bot = ", ordinateur);
            console.log("Votre choix = ", user);
            console.log("Vous etes egalite")
            process.exit();
        }
    }

    else{
        console.log("Choisissez une combinaison valable")
        process.exit();
    }
}


//Jeux de des
else if (game == 3) {
    let score = 0;
    BOT = 0;

    console.log("Bienvenue dans le jeu de dés");

    while (score < 50 && BOT < 50) {

        console.log("Lancement de ton premier dé");
        var firstdes = Math.floor(Math.random() * 6) + 1;

        console.log("Lancement de ton deuxième dé");
        var seconddes = Math.floor(Math.random() * 6) + 1;

        score += firstdes + seconddes;

        console.log("Tu as obtenu :", firstdes + seconddes);
        console.log("Votre score actuel :", score);


        console.log("Au tour de votre bot de lancer les dés");

        console.log("Lancement de son premier dé");
        var firstdesbot = Math.floor(Math.random() * 6) + 1;

        console.log("Lancement de son deuxième dé");
        var seconddesbot = Math.floor(Math.random() * 6) + 1;

        BOT += firstdesbot + seconddesbot;

        console.log("Le BOT a obtenu :", firstdesbot + seconddesbot);
        console.log("Score du BOT actuel :", BOT);


        if (score > 50) {
            console.log("Vous êtes au-dessus de 50");
            score -= firstdes + seconddes;
            console.log("Votre score revient à :", score);
        }

        if (BOT > 50) {
            console.log("Le BOT est au-dessus de 50");
            BOT -= firstdesbot + seconddesbot;
            console.log("Le score du BOT revient à :", BOT);
        }

        console.log("\n-----------------------------\n");
    }


    if (score == 50 && BOT == 50) {
        console.log("Vous êtes à égalité !");
        process.exit();
    }

    else if (score == 50) {
        console.log("Bien joué, vous avez gagné !!!");
        process.exit();
    }

    else if (BOT == 50) {
        console.log("Dommage, le BOT a gagné !");
        process.exit();
    }
}