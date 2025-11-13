const vetorPlanos = [];
const vetorPrecos = [];
const vetorQtdDias = [];
const vetorCodigo = [];

let start = true;
while (start) {
  const tipoPlano = prompt("Qual o tipo de plano (CARDIO, MAQUINAS ou PREMIUM) ? ");
  vetorPlanos.push(tipoPlano);

  const preco = prompt("Qual o preco do plano ? ");
  vetorPrecos.push(preco);

  const qtdDias = prompt("Qual a quantidade de dias da semana do treino ? ");
  vetorQtdDias.push(qtdDias);

  const codigo = prompt("Qual o o codigo do cliente(1-5) ? ");
  vetorCodigo.push(codigo);

  const finalizar = prompt("Deseja encerar? ");
  if (finalizar !== "nao") start = false;
}


function dadosCliente(pos, planos, precos, dias, codigos) {
    console.log("===== Dados do Cliente =====");
    console.log(`Código: ${codigos[pos]}`);
    console.log(`Tipo de plano: ${planos[pos]}`);
    console.log(`Preço: ${precos[pos]}R$`);
    console.log(`Dias por semana: ${dias[pos]}`);

}


function dadosCodCliente(codigoBusca, planos, precos, dias, codigos) {
    codigos.forEach((codigo,index) => {
        if (codigo === codigoBusca) {
            console.log("===== Dados do Cliente =====");
            console.log(`Código: ${codigos[index]}`);
            console.log(`Tipo de plano: ${planos[index]}`);
            console.log(`Preço: ${precos[index]}R$`);
            console.log(`Dias por semana: ${dias[index]}`);

        }
    });
}

const idCodigo = prompt("Digite o Código do cliente de 1-5: ")
dadosCodCliente(codigoBusca, vetorPlanos, vetorPrecos, vetorQtdDias, vetorCodigo);

// const posicao = prompt("Digite a posição do cliente que deseja ver:");
// dadosCliente(posicao, vetorPlanos, vetorPrecos, vetorQtdDias, vetorCodigo);




// console.log(
//     vetorPlanos,
//     vetorCodigo,
//     vetorPrecos,
//     vetorQtdDias
// )