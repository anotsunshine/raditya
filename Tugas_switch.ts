let simb0l: string = "*";

switch (simb0l) {
    case "+":
        console.log(`penjumlahan`);
    break;
    case "-":
        console.log(`Pengurangan`);
    break;
    case "*":
        console.log(`Perkalian`);
    break;
    case "/":
        console.log(`Pembagian`);
    break;
    case "%":
        console.log(`Sisa Bagi`);
    break;
    case "**":
        console.log(`Pangkat`);
    break;
    default:
        console.log(`Operator hanya +, -, *, /, %, **`);
}