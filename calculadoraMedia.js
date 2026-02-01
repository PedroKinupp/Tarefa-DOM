let contador = 1;
let soma = 0;

function enviar(nota){
    const textarea = document.getElementById("mostrarNotas");
    textarea.value += `A nota ${contador} foi ${nota}\n`;
    soma+=nota;
    contador++;
}

function normalizarValor(valor) {
    return valor.trim().replace(",", ".");
}

function adicionar() {
    const input = document.querySelector("#input");
    const texto = normalizarValor(input.value);
    if (texto === "") {
        alert("Por favor, insira uma nota");
        return;
    }
    const nota = Number(texto);

    if (Number.isNaN(nota)) {
        alert("A nota digitada é inválida");
        return;
    }
    if (nota < 0 || nota > 10) {
        alert("A nota digitada é inválida, por favor, insira uma nota válida.");
        return;
    }
    const notaArredondada = Math.round(nota * 100) / 100;
    enviar(notaArredondada);
    input.value = "";
}

function calcularMedia(){
    let media = soma/(contador-1);
    let resp = document.querySelector("#resp");
    resp.innerText = `A média é: ${Math.round(media*100)/100}`;
}

let btn_enviar = document.querySelector("#send");
btn_enviar.addEventListener("click", adicionar);

let btn_calcular = document.querySelector("#calc");
btn_calcular.addEventListener("click", calcularMedia);


