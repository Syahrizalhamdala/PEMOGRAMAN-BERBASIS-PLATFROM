let isMutu =(nilai) => {
    if (nilai >= 85 && nilai <= 100) {
        return "A";
    } else if (nilai >= 70 && nilai < 85) {
        return "B";
    } else if (nilai >= 65 && nilai < 69) {
        return "C";
    } else if (nilai >= 55 && nilai < 64) {         
        return "D";
    } else if (nilai >= 0 && nilai < 55) {
        return "E";
    } else {
        return "Nilai tidak valid";
    }
}
console.log(isMutu(100));  
