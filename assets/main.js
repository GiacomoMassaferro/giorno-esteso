const day = Number(prompt("inserisci il giorno della settimana in numero ( da 1 a 7):"));
const dayExtended = fromNumberToExtended(day);
console.log("il giorno corrispondente è: ", dayExtended);


function fromNumberToExtended(day) {
    switch (day) {
        case 1: return "lunedì";
        case 2: return "martedì";
        case 3: return "mercoledì";
        case 4: return "giovedì";
        case 5: return "venerdì";
        case 6: return "sabato";
        case 7: return "domenica";
        default: return "Errore!";
    }
}