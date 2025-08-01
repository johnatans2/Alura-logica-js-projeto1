//Declaração de Variáveis
let tentativas=0;
let numeroMinimo;
let numeroMaximo;
let numeroSecreto;
let chute;
//Inputs
window.alert("Boas vindas ao jogo do número secreto!");
numeroMinimo=window.parseInt(window.prompt("Digite o menor número inteiro que você deseja para o jogo:"));
numeroMaximo=window.parseInt(window.prompt("Digite o maior número inteiro que você deseja para o jogo:"));
numeroSecreto=window.parseInt(Math.random()*(numeroMaximo-numeroMinimo+1)+numeroMinimo);
//Processamento de Dados
do{
	tentativas++;
	chute=window.parseInt(window.prompt(`Digite um número inteiro entre ${numeroMinimo} e ${numeroMaximo}:`));
	if(chute!==numeroSecreto){
		if(chute>numeroSecreto){
			window.alert("Dica: o número secreto é menor");
		}else{
			window.alert("Dica: o número secreto é maior");
		}
	}
}while(chute!==numeroSecreto);
window.alert(`Parabéns, você acertou o número secreto ${numeroSecreto} em ${tentativas}  ${tentativas>1?"tentativas":"tentativa"}!`);