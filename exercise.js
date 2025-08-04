// 1) Quali sono i tipi primitivi principali in TypeScript?
// I tipi primitivi di TypeScript sono uguali a quelli di JS e in più ne abbiamo altri come 
// ad esempio Any
// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.
var nome = "Amedeo";
var age = 30;
var studyingTs = true;
// 3) Tipizza il parametro della seguente funzione:
// const greet = (name) => { return "Ciao " + name }
var saluto = function (name) {
    return ("Ciao" + name);
};
// 4) Specifica il tipo di ritorno della seguente funzione:
// const sum = (a: number, b: number) => { return a + b }
// la seguente funziona torna un valore di tipo number
// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.
var ivaZanicchi = function (n) {
    return n + (n * 0.22);
};
// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.
var concatString = function (str1, str2) {
    return (str1 + str2).length;
};
// 7) Cos'è un Type Union e come si scrive?
// TS permette di creare una UNIONE di diversi tipi al fine di descrivere meglio
// la tipizzazione di alcune porzione di codice
// si scrive dichiarando la variabile e poi dichiarando i vari tipi divisi da |
// 8) Crea una variabile che possa contenere un numero, null o undefined.
var num = 10;
// 10) Tipizza il seguente array di numeri nei due modi possibili:
// const numbers = [1, 2, 3]
var numeri = [1, 2, 3];
var numeri2 = [1, 2, 3];
// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.
var tuple = ["ciao", "sono", "Amedeo", 1, 3];
var studente1 = {
    name: "Carlo",
    voto: 10
};
var studente2 = {
    name: "Francesco",
    voto: 8
};
var arrayOfStudents = [];
arrayOfStudents.push(studente1);
arrayOfStudents.push(studente2);
// 17) Crea un oggetto che implementi l'interfaccia Auto.
var myCar = {
    marca: "Volkswagen",
    modello: "Golf V 1.9 TDI",
    anno: 2004,
    porte: 5,
    alimentazione: "Diesel"
};
