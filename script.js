let nome = prompt('Digite o seu nome');
let sobrenome = prompt('Digite seu sobrenome');
let nascimento = parseInt(prompt('Digite o ano em que você nasceu'));
let futuro = parseInt(prompt("Digite o ano em que você gostaria de saber quantos anos terá: "));

let nome_completo = nome + ' ' + sobrenome
let idade = futuro - nascimento

console.log(`Olá ${nome_completo}, em ${futuro} você terá ${idade}!`)
alert(`Olá ${nome_completo}, em ${futuro} você terá ${idade}!`);

