const vetorPlanos = [];
const vetorPrecos = [];
const vetorQtdDias = [];
const vetorCodigo = [];

let start = true;
while (start) {
  const tipoPlano = prompt("Qual o tipo de plano (CARDIO, MAQUINAS ou PREMIUM) ? ").toLocaleUpperCase();
  vetorPlanos.push(tipoPlano);

  const preco = Number(prompt("Qual o preco do plano ? (ou -1 para encerrar):"));
  if(preco === -1) break; //encerra a entrada
  vetorPrecos.push(preco);

  const qtdDias = prompt("Qual a quantidade de dias da semana do treino ? ");
  vetorQtdDias.push(qtdDias);

  const codigo = Number(prompt("Qual o o codigo do cliente(1-5) ? "));
  vetorCodigo.push(codigo);

  const finalizar = prompt("Deseja encerar? ");
  if (finalizar !== "nao") start = false;
}


// 2. função pra exibir os dados de um cliente
function dadosCliente(pos, planos, precos, dias, codigos) {
    console.log("===== Dados do Cliente =====");
    console.log(`Código: ${codigos[pos]}`);
    console.log(`Tipo de plano: ${planos[pos]}`);
    console.log(`Preço: ${precos[pos]}R$`);
    console.log(`Dias por semana: ${dias[pos]}`);

}

// 3. FUNÇÃO PARA BUSCAR CLIENTE POR CÓDIGO
function buscarClienteCodigo(codigoBusca, codigos) {
    for (let i = 0; i < codigos.length; i++){
        if (codigos[i] === codigoBusca) {
            return i; //Retorna a posição
        }
    }
    return -1 //caso não encontrado
}

const idCodigo = Number(prompt("Digite o código do cliente que deseja buscar (1 a 5):"));

const posEncontrada = buscarClienteCodigo(idCodigo, vetorCodigo);

if (posEncontrada === -1) {
    alert(`Cliente não encontrado`);
}else{
    dadosCliente(posEncontrada, vetorPlanos, vetorPrecos, vetorQtdDias, vetorCodigo);
}




// function dadosCodCliente(codigoBusca, planos, precos, dias, codigos) {
//     codigos.forEach((codigo,index) => {
//         if (codigo === codigoBusca) {
//             console.log("===== Dados do Cliente =====");
//             console.log(`Código: ${codigos[index]}`);
//             console.log(`Tipo de plano: ${planos[index]}`);
//             console.log(`Preço: ${precos[index]}R$`);
//             console.log(`Dias por semana: ${dias[index]}`);

//         }
//     });
// }

// const idCodigo = prompt("Digite o Código do cliente de 1-5: ")
// dadosCodCliente(idCodigo, vetorPlanos, vetorPrecos, vetorQtdDias, vetorCodigo);





// const posicao = prompt("Digite a posição do cliente que deseja ver:");
// dadosCliente(posicao, vetorPlanos, vetorPrecos, vetorQtdDias, vetorCodigo);




// console.log(
//     vetorPlanos,
//     vetorCodigo,
//     vetorPrecos,
//     vetorQtdDias
// )