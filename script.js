document.addEventListener('DOMContentLoaded', () => {
    const visorDaCalculadora = document.getElementById('display');
    const todosOsBotoes = document.querySelectorAll('.btn');

    let valorAtualNoVisor = '';
    let valorGuardado = '';
    let operacaoPendente = '';

    function atualizarVisor() {
        if (valorAtualNoVisor === '' || valorAtualNoVisor === null) {
            visorDaCalculadora.innerText = '0';
        } else {
            visorDaCalculadora.innerText = valorAtualNoVisor;
        }
    }
    
    atualizarVisor();

    todosOsBotoes.forEach(botao => {
        botao.addEventListener('click', () => {
            const valorDoBotao = botao.dataset.value;
            
            const ehOperador = botao.classList.contains('funcao');

            if (valorDoBotao === 'C') {
                valorAtualNoVisor = '';
                valorGuardado = '';
                operacaoPendente = '';
            } else if (valorDoBotao === '=') {
                if (valorAtualNoVisor && valorGuardado) {
                    valorAtualNoVisor = String(realizarCalculo(valorGuardado, operacaoPendente, valorAtualNoVisor));
                    valorGuardado = '';
                    operacaoPendente = '';
                }
            } else if (ehOperador) {
                if (valorAtualNoVisor) {
                    operacaoPendente = valorDoBotao;
                    valorGuardado = valorAtualNoVisor;
                    valorAtualNoVisor = ''; 
                }
            } else { 
                valorAtualNoVisor += valorDoBotao;
            }
            
            atualizarVisor();
        });
    });

    const realizarCalculo = (primeiroNumero, operador, segundoNumero) => {
        const num1 = parseFloat(primeiroNumero);
        const num2 = parseFloat(segundoNumero);

        switch (operador) {
            case '+': return num1 + num2;
            case '-': return num1 - num2;
            case '*': return num1 * num2;
            case '/':
                if (num2 === 0) return 'Erro!';
                return num1 / num2;
            default: return segundoNumero;
        }
    };
});