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

  const qtdDias = Number(prompt("Qual a quantidade de dias da semana do treino ? "));
  vetorQtdDias.push(qtdDias);

  const codigo = Number(prompt("Qual o o codigo do cliente(1-5) ? "));
  vetorCodigo.push(codigo);

  const finalizar = prompt("Deseja encerar? ");
  if (finalizar !== "nao") start = false;
}


// 2. função pra exibir os dados de um cliente
function dadosCliente(pos) {
    console.log("===== Dados do Cliente =====");
    console.log(`Código: ${vetorCodigo[pos]}`);
    console.log(`Tipo de plano: ${vetorPlanos[pos]}`);
    console.log(`Preço: ${vetorPrecos[pos]}R$`);
    console.log(`Dias por semana: ${vetorQtdDias[pos]}`);
}


// 3. FUNÇÃO PARA BUSCAR CLIENTE POR CÓDIGO
function buscarClienteCodigo(codigo) {
    for (let i = 0; i < vetorCodigo.length; i++){
        if (vetorCodigo[i] === codigo) {
            return i; //Retorna a posição
        }
    }
    return -1 //caso não encontrado
}


//4. Função para encontrar quem treina mais dias
function treinaMaisDias() {
    if (vetorQtdDias.length === 0) {
        return -1
    }

    let maxDias = vetorQtdDias[0];
    let posCliente = 0

    vetorQtdDias.forEach((element,index)=>{
        if (element > maxDias) {
            maxDias = element;
            posCliente = index;
        }
    });
    return posCliente;

}

//5. Função para mostrar um vetor
const mostrarVetor = ()=>{
    const selecionarVetor = prompt(`Selecione um Vetor Que vc deseja Acessar(planos, precos, dias, codigo):`).toLocaleLowerCase();
    
    switch (selecionarVetor){
        case "planos":
            console.log(vetorPlanos);
            break;
        case "precos":
            console.log(vetorPrecos);
            break;
        case "dias":
            console.log(vetorQtdDias);
            break;
        case "codigo":
            console.log(vetorCodigo);
            break;
        default:
            console.log("Vetor Inválido Meu Amigo!");
    }
}


//6.Função para calcular o treino médio Criar e chamar uma função que retorne a média da quantidade de dias de treino.

const treinoMedio = ()=>{
    const somaTotal = vetorQtdDias.reduce((acumulador,atual)=>{
        const total = acumulador + atual;
        return total;
    },0);
    const media = somaTotal / vetorQtdDias.length;
    return media
}


//buscar pelo código
const idCodigo = Number(prompt("Digite o código do cliente que deseja buscar (1 a 5):"));

const posEncontrada = buscarClienteCodigo(idCodigo);

if (posEncontrada === -1) {
    alert(`Cliente não encontrado`);
}else{
    dadosCliente(posEncontrada);
}


//exibindo quem treina mais dias

const posTreinaMDias = treinaMaisDias();

if (posTreinaMDias === -1) {
    console.log(`Cliente Não Encontrado`);
}else{
    console.log(`=== Cliente que treinou mais foi:`);
    dadosCliente(posTreinaMDias);
}

//exibindo vetor específico
mostrarVetor();

//exibindo o treino médio
console.log(`O treino médio dos clientes é de ${treinoMedio()}`);