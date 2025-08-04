// 1) Quali sono i tipi primitivi principali in TypeScript?

// I tipi primitivi di TypeScript sono uguali a quelli di JS e in più ne abbiamo altri come 
// ad esempio Any

// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.

const nome: string = "Amedeo"
const age: number = 30
const studyingTs: boolean = true


// 3) Tipizza il parametro della seguente funzione:
// const greet = (name) => { return "Ciao " + name }
const saluto = (name: string) => {
return ("Ciao" + name)
}


// 4) Specifica il tipo di ritorno della seguente funzione:
// const sum = (a: number, b: number) => { return a + b }

// la seguente funziona torna un valore di tipo number

// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.
const ivaZanicchi = (n: number) => {
    return n + (n * 0.22)
}

// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.

const concatString = (str1: string, str2: string) => {
    return (str1 + str2).length
}
// 7) Cos'è un Type Union e come si scrive?

// TS permette di creare una UNIONE di diversi tipi al fine di descrivere meglio
// la tipizzazione di alcune porzione di codice
// si scrive dichiarando la variabile e poi dichiarando i vari tipi divisi da |

// 8) Crea una variabile che possa contenere un numero, null o undefined.
const num: number | null | undefined = 10

// 9) Crea un tipo per rappresentare i giorni della settimana usando union di stringhe letterali.
type GiornoSettimana =
  | "Lunedì"
  | "Martedì"
  | "Mercoledì"
  | "Giovedì"
  | "Venerdì"
  | "Sabato"
  | "Domenica";

// 10) Tipizza il seguente array di numeri nei due modi possibili:
// const numbers = [1, 2, 3]

const numeri: number[] = [1,2,3]
const numeri2: Array<number> = [1,2,3]
// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.
const tuple: [string, string, string, number, number] = ["ciao", "sono", "Amedeo", 1, 3]
// 12) Qual è la differenza tra type e interface?
// le interface ereditano tutte le proprietà dei type, ma in più si possono estendere
// come le classi e possono ricevere tipi come parametri, ovvero i generics

// 13) Definisci un'interfaccia in TypeScript per un oggetto dotato di proprietà "firstname", "lastname", e "age".
interface Human {
    firstname: "Amedeo",
    lastname: "Mignano",
    age: 30
}

// 14) Crea un'interfaccia per un utente con email obbligatoria e telefono opzionale.

interface Utente {
  email: string;
  telefono?: string;
}
// 15) Crea un array tipizzato di oggetti "Studente" con nome e voto.
interface Studente {
    name: string
    voto: number
}

const studente1: Studente = {
    name: "Carlo",
    voto: 10

}
const studente2: Studente = {
    name: "Francesco",
    voto: 8

}
const arrayOfStudents: Studente[] = []
arrayOfStudents.push(studente1)
arrayOfStudents.push(studente2)


// 16) Crea un'interfaccia base "Veicolo" e estendila per creare "Auto".

interface Veicolo {
  marca: string;
  modello: string;
  anno: number;
}

interface Auto extends Veicolo {
    porte: number
    alimentazione: "Diesel" | "Benzina" | "Ibrida" | "Gpl" | "Metano" | "Elettrica"
}


// 17) Crea un oggetto che implementi l'interfaccia Auto.
const myCar: Auto = {
    marca: "Volkswagen",
    modello: "Golf V 1.9 TDI",
    anno: 2004,
    porte: 5,
    alimentazione: "Diesel"
}
// 18) Cosa sono i Generics in TypeScript?
// Un GENERIC è un TIPO che viene passato come ARGOMENTO per un'INTERFACCIA.

// 19) È possibile avere più tipi generici in un'interfaccia?
// SI

// 20) Crea un'interfaccia generica per una risposta API.  
interface ApiResponse<A> {
  success: boolean;
  data: A;
  error?: string;
}

