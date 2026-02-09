let winsCount = 80;
let lossesCount = 2;

let winsBalance = getWinsBalance(winsCount, lossesCount);
let playerLevel = getPlayerLevel(winsBalance);

console.log(getPlayerLvelMessage(winsBalance, playerLevel));


function getWinsBalance(winsCount, lossesCount) {
    return  winsCount - lossesCount;
}

function getPlayerLevel(winsBalance) {
    return winsBalance < 10 ? "Ferro" :
    winsBalance > 10 && winsBalance <= 20 ?"Bronze" :
    winsBalance > 20 && winsBalance <= 50 ?"Prata" :
    winsBalance > 50 && winsBalance <= 80 ?"Ouro" :
    winsBalance > 80 && winsBalance <= 90 ?"Diamante" :
    winsBalance > 90 && winsBalance <= 100 ?"Lendário" :
    "Imortal";
}

function getPlayerLvelMessage(winsBalance, palyerLevel) {
    return `O Herói tem um saldo de **${winsBalance}** e está no nível **${palyerLevel}**`;
}