let numeroSecreto = Math.floor(Math.random() * 10) + 1;

function verificar() {let palpite = document.getElementById("inputNumero").value;
let mensagem = document.getElementById("mensagem");

if (palpite == numeroSecreto) {
    mensagem.innerText = "Parabens, você acertou! Vamos, Richmond!"
} else if (palpite < numeroSecreto) {
mensagem.innerText = "BELIVE! E tente um numero maior.";
} else{
    mensagem.innerText ="Seja um peixinho dourado e tente um numero menor.";
}
}