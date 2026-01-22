function score(vitorias, derrotas) {
    return vitorias - derrotas;
}

let saldo = score(112, 37);

function nivelDoHeroi(saldo) {      
    if (saldo <= 10) {
        return "Ferro";
    } else if (saldo >= 11 && saldo <= 20) {
        return "Bronze";
    } else if (saldo >= 21 && saldo <= 50) {
        return "Prata";
    } else if (saldo >= 51 && saldo <= 80) {
        return "Ouro";
    } else if (saldo >= 81 && saldo <= 90) {
        return "Diamante";
    } else if (saldo >= 91 && saldo <= 100) {
        return "Lendário";
    } else {
        return "Imortal";
    }
}

console.log(
  "O Herói tem de saldo de " + saldo + " está no nível de " + nivelDoHeroi(saldo)
);