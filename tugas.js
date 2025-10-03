console.log("1. Menentukan Status Keanggotaan Mafia");
function cekMafia(nama, umur, tempat, tabungan) {
  tempat = tempat.toLowerCase();

  // Don
  if (umur > 40 && ["nevada", "new york", "havana"].includes(tempat) && tabungan > 10000000) {
    return `${nama} kemungkinan adalah seorang anggota mafia dengan pangkat Don.`;
  }
  // Underboss
  else if (umur >= 25 && umur <= 40 && ["new jersey", "manhattan", "nevada"].includes(tempat) && tabungan >= 1000000 && tabungan <= 2000000) {
    return `${nama} kemungkinan adalah seorang anggota mafia dengan pangkat Underboss.`;
  }
  // Capo
  else if (umur >= 18 && umur <= 24 && ["california", "detroit", "boston"].includes(tempat) && tabungan < 1000000) {
    return `${nama} kemungkinan adalah seorang anggota mafia dengan pangkat Capo.`;
  }
  else {
    return `${nama} tidak mencurigakan.`;
  }
}

// Contoh penggunaan
console.log(cekMafia("Reza", 45, "New York", 12000000));
console.log(cekMafia("Rossi", 30, "Nevada", 1500000));
console.log(cekMafia("Luca", 20, "Boston", 500000));
console.log(cekMafia("Andi", 22, "Jakarta", 10000));

console.log("\n2. Seleksi Calon Programmer");
function seleksiProgrammer(nilaiCoding, nilaiInterview) {
  let hasilCoding;
  
  if (nilaiCoding > 80) {
    hasilCoding = "LOLOS";
  } else if (nilaiCoding >= 60 && nilaiCoding <= 80) {
    hasilCoding = "DIPERTIMBANGKAN";
  } else {
    hasilCoding = "GAGAL";
  }

  let hasilInterview = (nilaiInterview === "A" || nilaiInterview === "B") ? "LOLOS" : "GAGAL";

  if ((hasilCoding === "LOLOS" || hasilCoding === "DIPERTIMBANGKAN") && hasilInterview === "LOLOS") {
    return "Selamat Kamu Berhasil Menjadi Calon Programmer";
  } else {
    return "Maaf Kamu Belum Berhasil Menjadi Calon Programmer";
  }
}

// Contoh penggunaan
console.log(seleksiProgrammer(85, "A"));  // Lolos
console.log(seleksiProgrammer(75, "B"));  // Lolos
console.log(seleksiProgrammer(55, "C"));  // Gagal


console.log("\n3. Tarif Masuk Disneyland");
function tarifDisney(umur, tinggi) {
  let harga;

  if (umur < 1) {
    return "Dilarang masuk";
  } else if (umur < 3) {
    harga = 30000;
    if (umur >= 2 && tinggi > 70) {
      harga += 10000;
    }
  } else if (umur < 7) {
    harga = 40000;
    if (umur >= 4 && tinggi > 120) {
      harga += 15000;
    }
  } else if (umur < 10) {
    harga = 50000;
    if (umur >= 8 && tinggi > 150) {
      harga += 20000;
    }
  } else {
    harga = 80000;
  }

  return `Tarif masuk: Rp ${harga}`;
}

// Contoh penggunaan
console.log(tarifDisney(0, 60));   // Dilarang masuk
console.log(tarifDisney(2, 80));   // Rp 40000
console.log(tarifDisney(5, 130));  // Rp 55000
console.log(tarifDisney(9, 160));  // Rp 70000
console.log(tarifDisney(12, 170)); // Rp 80000

