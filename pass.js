
let username = "admin1";
let password = "admin123";
let status;

if (username == "admin"){
    if (password == "admin123") {
        status = "Login Berhasil";
    } else {
        status ="Password Salah";
    }   
} else {
    status = "Username Tidak Ditemukan";
} 

console.log(status);