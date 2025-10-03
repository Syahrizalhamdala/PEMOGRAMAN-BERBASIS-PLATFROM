let isEvenOrOdd = (number) => {
    if (number % 2 === 0) {
        return "Bilangan Genap";
    } else {
        return "Bilangan Ganjil";
    }
}
console.log(isEvenOrOdd(10)); // Bilangan Genap
console.log(isEvenOrOdd(7));  // Bilangan Ganjil