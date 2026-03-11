//contenu de page apparaît avant le code s'execute (en soi, tout à fait logique-)//
document.addEventListener('DOMContentLoaded', function() { //"addEventListener", c'est un écouteur d'événement qui attend que le contenu de la page soit chargé avant d'exécuter le code à l'intérieur de la fonction (de ce que j'ai pu lire et comprendre) et "DOMContentLoaded" est un événement qui se déclenche lorsque le contenu HTML de la page est entièrement chargé, comme ça je suis pas trop perdue//
    //on récupère les éléments du DOM dont on a besoin ("getElementById" est une méthode qui permet de récupérer un élément du DOM en utilisant son ID (c'est comme si on demandait à la page de nous donner un objet spécifique, finalement))//
    const weightInput = document.getElementById('weight'); //champ saisie poids//
    const heightInput = document.getElementById('height'); //champ saisie taille//
    const calculateButton = document.getElementById('calculate'); //bouton calcul//
    const resultDisplay = document.getElementById('result'); //champ affichage résultat//

    //on ajoute un écouteur d'événement au bouton de calcul du coup, pour que lorsque l'utilisateur clique dessus, la fonction de calcul de l'IMC soit exécutée-//
    calculateButton.addEventListener('click', function(addition) { //l'événement "click" est déclenché lorsque l'utilisateur clique sur le bouton de calcul, et la fonction qui suit est exécutée en réponse à cet événement-//
        //on récupère les valeurs saisies par l'utilisateur et on les convertit en nombres
        const weight = parseFloat(weightInput.value); //poids en kg (donc, on utilise "parseFloat" pour convertir la valeur saisie en nombre à virgule flottante, ce qui est important pour les calculs)//
        const height = parseFloat(heightInput.value); //taille en cm (on utilise "parseFloat" pour la même raison que le poids)//
        const resultContainer = document.querySelector('#result')
        const weightNumber = parseFloat(document.querySelector("#nmbOne").value)
        const heightNumber = parseFloat(document.querySelector("#nmbTwo").value)
        //on vérifie que les entrées sont valides (numériques et positives), si non, on affiche un message d'erreur et on arrête l'exécution de la fonction!//
        if (isNaN(weightNumber) || isNaN(heightNumber) || weightNumber <= 0 || heightNumber <= 0) {
            resultContainer.textContent = 'Veuillez entrer des valeurs valides pour le poids et la taille. 😕'; //le message d'erreur-//
            return; //donc on arrête l'exécution si les entrées ne sont pas valides//
        }
        resultDisplay.textContent = "resultat : " + (weightNumber / (heightNumber * heightNumber)).toFixed(2) + " kg/m²"; //calcul de l'IMC et affichage du résultat, en arrondissant à deux décimales pour une meilleure lisibilité-//
        if (isNaN(weightNumber) || isNaN(heightNumber) || weightNumber <= 0 || heightNumber <= 0) {
        resultContainer.textContent = 'Veuillez entrer des valeurs valides pour le poids et la taille. 😕'; //le message d'erreur-//
        return; //donc on arrête l'exécution si les entrées ne sont pas valides//
        }

        //on calcule l'imc en utilisant la formule : imc = poids / (taille * taille), donc on divise le poids par le carré de la taille pour obtenir l'IMC-.. Je fais 29.2 donc en surpoids, c'est bien ce que je pensais :')//
        const bmi = weightNumber / (heightNumber * heightNumber); //bmi, c'est l'acronyme de Body Mass Index (anglais), ou Indice de Masse Corporelle (français), donc imc-//

        //on affiche le résultat de l'imc avec une interprétation.. On initialise une variable pour stocker l'interprétation de l'IMC en fonction de sa valeur, et on utilise des conditions pour déterminer l'interprétation appropriée-//
        let interpretation = '';
        if (bmi < 18.5) {
            interpretation = 'Sous-poids 😟';
        } else if (bmi >= 18.5 && bmi < 25) {
            interpretation = 'Poids normal 🙂';
        } else if (bmi >= 25 && bmi < 30) {
            interpretation = 'Surpoids 😕';
        } else {
            interpretation = 'Obèse 😟';
        }

        //on fini par afficher le résultat de l'imc ET son interprétation! "toFixed(2)" est utilisé pour arrondir le résultat de l'imc à deux décimales, ce qui rend l'affichage mieux à lire et comprendre (techniquement)//
        resultDisplay = document.getElementById('resultat'); //champ affichage résultat//
        resultDisplay.textContent = `Votre IMC est ${bmi.toFixed(2)}. ${interpretation}`; //et l'affichage du résultat, du coup "resultDisplay.textContent" est utilisé pour mettre à jour le contenu textuel de l'élément qui affiche le résultat-.. puis on utilise les $ {} pour mettre les variables "bmi.toFixed(2)" et "interpretation" dans la chaîne de caractères affichée, ce qui permet d'afficher le résultat de l'imc et son interprétation de manière claire et compréhensible!//
    });
});
