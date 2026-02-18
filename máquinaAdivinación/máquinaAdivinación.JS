/*Historias de usuario:

You should initialize the five variables fortune1, fortune2, fortune3, fortune4, and fortune5 with a string value of your choice. You can use the below options if you like:

"Your cat will look very cuddly today."
"The weather will be nice tomorrow."
"Be cautious of your new neighbors."
"You will find a new hobby soon."
"It would be wise to avoid the color red today."
Debes seleccionar un número aleatorio entre 1 y 5, inclusive, y asignarlo a la variable randomNumber.

You should create a selectedFortune variable and assign the appropriate fortune based on these rules:

Si randomNumber es 1, asigna el valor de fortune1 a selectedFortune.
Si randomNumber es 2, asigna el valor de fortune2 a selectedFortune.
Si randomNumber es 3, asigna el valor de fortune3 a selectedFortune.
Si randomNumber es 4, asigna el valor de fortune4 a selectedFortune.
Si randomNumber es 5, asigna el valor de fortune5 a selectedFortune.
Debes registrar en la consola el selectedFortune. */

let fortune1 ="You will find a new hobby soon.";
let fortune2 ="The weather will be nice tomorrow.";
let fortune3 ="Be cautious of your new neighbors.";
let fortune4 ="It would be wise to avoid the color red today.";
let fortune5 ="Your cat will look very cuddly today.";

let randomNumber = Math.floor(Math.random() * 5) + 1;

let selectedFortune;

if(randomNumber ===1){
selectedFortune =fortune1
}else if(randomNumber ===2){
selectedFortune =fortune2
}else if(randomNumber ===3){
selectedFortune =fortune3
}else if(randomNumber ===4){
selectedFortune =fortune4
}else if(randomNumber ===5){
selectedFortune =fortune5
}

console.log(selectedFortune);