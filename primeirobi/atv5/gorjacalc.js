const valorConta=200;
const percentualGorjeta=15;
const valorGorjeta=valorConta*(percentualGorjeta/100)
const valortotal = valorConta+valorGorjeta
console.log("Seu Total é de R$ "+valortotal.toFixed(2), "O Valor da Sua conta é R$ "+valorConta.toFixed(2),"e o valor da Gorjeta é R$ "+valorGorjeta.toFixed(2));
