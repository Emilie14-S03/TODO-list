document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('taskInput'); //le champ de saisie pour les tâches//
    const addButton = document.getElementById('addButton'); //le bouton pour ajouter une tâche//
    const todoList = document.getElementById('todoList'); //la liste où les tâches seront affichées//

    function addTask() { //fonction pour ajouter une tâche à la liste, c'est obvious après-//
        const taskText = taskInput.value.trim(); //là, on récupère le texte saisi par l'utilisateur et on utilise "trim()" pour enlever les espaces inutiles au début et à la fin de la chaîne de caractères, ce qui permet d'éviter d'ajouter des tâches vides ou avec des espaces seulement- (les autres diraient "pretty nifty, huh?" j'adore les memes—)//
        if (taskText !== '') { //on vérifie que le texte de la tâche n'est pas vide après avoir enlevé les espaces, pour éviter d'ajouter des tâches vides à la liste-//
            const listItem = document.createElement('li'); //on crée un nouvel élément de liste (li) pour représenter la tâche dans la liste des tâches//
            listItem.className = 'todo-item'; //on ajoute une classe CSS à l'élément de liste pour pouvoir le styliser plus tard avec du CSS, c'est toujours mieux d'avoir des classes pour ça-//
            listItem.innerHTML = `
                <span>${taskText}</span>
                <button class="delete-button">Supprimer</button>
            `; //on définit le contenu HTML de l'élément de liste, en utilisant une structure qui inclut un span pour afficher le texte de la tâche et un bouton pour supprimer la tâche, c'est une manière simple et efficace d'organiser le contenu de chaque tâche dans la liste!//
            todoList.insertBefore(listItem, todoList.firstChild); //on ajoute le nouvel élément de liste au début de la liste des tâches, en utilisant "insertBefore" pour insérer le nouvel élément avant le premier enfant de la liste, ce qui permet d'afficher les tâches les plus récentes en haut de la liste-, donc c'est plus facile pour l'utilisateur de voir les tâches qu'il vient d'ajouter sans avoir à faire défiler la liste vers le bas-//
            taskInput.value = ''; //on vide le champ de saisie après avoir ajouté la tâche, pour que l'utilisateur puisse facilement ajouter une nouvelle tâche sans avoir à effacer manuellement le texte précédent, c'est une petite touche de convivialité qui rend l'expérience utilisateur plus fluide et agréable! :D//

            const deleteButton = listItem.querySelector('.delete-button'); //on prend le bouton de suppression à l'intérieur de l'élément de liste que j'ai créée, en utilisant "querySelector" pour trouver le bouton avec la classe "delete-button" qui se trouve dans le nouvel élément de liste (logique), ce qui nous permet d'ajouter un événement de clic à ce bouton pour supprimer la tâche correspondante lorsqu'il est cliqué!//
            deleteButton.addEventListener('click', function() { //on ajoute un écouteur d'événement de clic au bouton de suppression, pour que lorsque l'utilisateur clique sur ce bouton, la fonction juste en bas de celle-là soit exécutée pour supprimer la tâche correspondante de la liste//
                todoList.removeChild(listItem); //on supprime l'élément de liste correspondant à la tâche en utilisant "removeChild" pour enlever le nouvel élément de liste de la liste des tâches, ce qui permet à l'utilisateur de supprimer facilement les tâches qu'il ne veut plus voir dans la liste//
            });
        }
    }

    addButton.addEventListener('click', addTask); //on ajoute un écouteur d'événement de clic au bouton d'ajout de tâche, pour que lorsque l'utilisateur clique sur ce bouton, la fonction "addTask" soit exécutée pour ajouter la tâche à la liste-//
    taskInput.addEventListener('keypress', function(event) { //on ajoute un écouteur d'événement de pression de touche clavier au champ de saisie des tâches, pour que lorsque l'utilisateur appuie sur la touche "Enter" (en plus du clic sur le bouton d'ajout!), la fonction "addTask" soit également exécutée pour ajouter la tâche à la liste, ce qui donne à l'utilisateur une maniabilité plus fluide et pratique! :D//
        if (event.key === 'Enter') {
            addTask();
        } //on vérifie si la touche pressée est "Enter", et si c'est le cas, on appelle la fonction "addTask" pour ajouter la tâche à la liste, ce qui permet à l'utilisateur d'ajouter des tâches rapidement en utilisant le clavier sans avoir à cliquer sur le bouton d'ajout à chaque fois! ^^//
    });
});