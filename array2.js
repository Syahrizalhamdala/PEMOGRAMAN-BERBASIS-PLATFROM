let buah =[
    ['pisang',10000],
    ['apel',15000],
    ['mangga',20000],
    ['jeruk',25000]
];
console.log(`${buah[2][1]}`);

for (let b = 0; b < buah.length; b++) {
    for (let k = 0; k < buah[b].length; k++) {
        console.log(buah[b][k]);
    }
}

for (let fruits of buah) {
    console.log(`Nama buah: ${fruits[0]}, Harga: ${fruits[1]}`);
}