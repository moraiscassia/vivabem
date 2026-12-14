//Habitos
const linhasTabela = document.querySelectorAll("#tabelaHabitos tr");
for (var i = 1; i < linhasTabela.length; i++) {
    linhasTabela[i].addEventListener("mouseenter", function () {
        this.style.backgroundColor = "#c8e6c9";
    });

    linhasTabela[i].addEventListener("mouseleave", function () {
        this.style.backgroundColor = "";
    });
}

function ordenarHabitos(ordem) {
    const lista = document.getElementById("listaHabitos");
    const itens = lista.querySelectorAll("li");

    const textos = [];
    for (var i = 0; i < itens.length; i++) {
        textos.push(itens[i].textContent);
    }

    for (var i = 0; i < textos.length - 1; i++) {
        for (var j = 0; j < textos.length - 1 - i; j++) {
            var condicao;
            if (ordem === 'crescente') {
                condicao = textos[j] > textos[j + 1];
            } else {
                condicao = textos[j] < textos[j + 1];
            }

            if (condicao) {
                var aux = textos[j];
                textos[j] = textos[j + 1];
                textos[j + 1] = aux;
            }
        }
    }

    for (var i = 0; i < itens.length; i++) {
        itens[i].textContent = textos[i];
    }

    // Altera o estilo dinamicamente
    lista.classList.remove("crescente", "decrescente");
    if (ordem === 'crescente') {
        lista.classList.add("crescente");
    } else {
        lista.classList.add("decrescente");
    }
}

//Formulário
const chkOutros = document.querySelector('input[value="outros"]');
const outrosTexto = document.getElementById("outrosTexto");
chkOutros?.addEventListener("change", function () {
    if (this.checked) {
        outrosTexto.style.display = "block";
    } else {
        outrosTexto.style.display = "none";
        outrosTexto.value = ""; // limpa o texto se desmarcar
    }
});

//Validação do formulário
const form = document.querySelector('#formOpiniao')

form?.addEventListener("submit", function (event) {
    event.preventDefault();
    const nome = document.getElementById("nome").value;
    const faixa = document.getElementById("faixa").value;
    const habitos = document.querySelector('input[name="habitos"]:checked');
    const praticas = document.querySelectorAll('input[name="praticas"]:checked');
    const mensagem = document.getElementById("mensagem").value;

    var mensagensErro = [];

    if (nome === "") mensagensErro.push("Nome");
    if (faixa === "") mensagensErro.push("Faixa etária");
    if (!habitos) mensagensErro.push("Hábitos saudáveis");
    if (praticas.length === 0) mensagensErro.push("Quais hábitos você já pratica");
    if (mensagem === "") mensagensErro.push("Mensagem");


    // Se "Outros" estiver marcado e o campo de texto estiver vazio
    if (chkOutros.checked && outrosTexto.value.trim() === "") {
        mensagensErro.push("Especifique os hábitos em 'Outros'");
    }

    if (mensagensErro.length > 0) {
        if (mensagensErro.length === 1) {
            alert("Preencha o seguinte campo: " + mensagensErro.join(", "));
        } else {
            alert("Preencha os seguintes campos: " + mensagensErro.join(", "));
        }
    } else {
        alert("Validação concluída. Nenhum dado foi enviado.");
        form.reset();
        outrosTexto.style.display = "none";
    }
});

//Calculadora
function valores(precisaDoSegundo = true) {
    const primeiro = document.getElementById("n1");
    const segundo = document.getElementById("n2");
    const n1 = primeiro.valueAsNumber;

    if (!Number.isFinite(n1)) {
        alert("Digite um número válido em Valor 1.");
        primeiro.focus();
        return null;
    }
    if (!precisaDoSegundo) return { n1 };

    const n2 = segundo.valueAsNumber;
    if (!Number.isFinite(n2)) {
        alert("Esta operação precisa de dois números. Preencha Valor 2.");
        segundo.focus();
        return null;
    }
    return { n1, n2 };
}

function somar() {
    const vals = valores();
    if (vals === null) return; // Se os valores não forem válidos, sai da função
    const { n1, n2 } = vals;
    alert(`A Soma é ${n1 + n2}`);
}

function subtrair() {
    const vals = valores();
    if (vals === null) return;
    const { n1, n2 } = vals;
    alert(`Resultado da subtração: ${n1 - n2}`);
}

function multiplicar() {
    const vals = valores();
    if (vals === null) return;
    const { n1, n2 } = vals;
    alert(`Resultado da multiplicação: ${n1 * n2}`);
}

function dividir() {
    const vals = valores();
    if (vals === null) return;
    const { n1, n2 } = vals;
    if (n2 === 0) {
        alert("Não é possível dividir por zero!");
    } else {
        alert(`Resultado da divisão: ${n1 / n2}`);
    }
}

function radiciacao() {
    const vals = valores(false);
    if (vals === null) return;
    const { n1 } = vals;
    if (n1 < 0) {
        alert("Não é possível calcular a raiz de um número negativo!");
    } else {
        alert(`Raiz quadrada de ${n1}: ${Math.sqrt(n1).toFixed(2)}`);
    }
}

function porcentagem() {
    const vals = valores();
    if (vals === null) return;
    const { n1, n2 } = vals;
    const porcentagemResultado = ((n1 * n2) / 100).toFixed(2);
    alert(`${n2}% de ${n1} é ${porcentagemResultado}`);
}

function potenciacao() {
    const vals = valores();
    if (vals === null) return;
    const { n1, n2 } = vals;
    const resultado = Math.pow(n1, n2);
    if (!Number.isFinite(resultado)) {
        alert("Essa potência não tem resultado real finito representável.");
        return;
    }
    alert(`${n1} elevado a ${n2} é ${resultado}`);
}

function fatorar() {
    const vals = valores(false);
    if (vals === null) return;
    const { n1 } = vals;
    if (n1 > 170) {
        alert("Para calcular o fatorial, use um inteiro de 0 a 170.");
        return;
    }
    if (n1 < 0 || n1 % 1 !== 0) {
        alert("Não é possível fatorar números negativos ou decimais!");
    } else {
        var resultado = 1;
        for (var i = 1; i <= n1; i++) {
            resultado = resultado * i;
        }
        alert(`Fatorial de ${n1}: ${resultado}`);
    }
}

function calcularImc() {
    const vals = valores();
    if (vals === null) return;
    const { n1: peso, n2: altura } = vals;

    if (peso <= 0 || altura <= 0) {
        alert("Informe valores válidos para peso (N1 em kg) e altura (N2 em metros).");
        return;
    }

    const imc = peso / (altura * altura);
    var classificacao = "";
    var recomendacao = '';

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        recomendacao = "Consulte um nutricionista para uma dieta adequada.";
    } else if (imc < 24.9) {
        classificacao = "Peso normal";
        recomendacao = "Continue mantendo hábitos saudáveis!";
    } else if (imc < 29.9) {
        classificacao = "Sobrepeso";
        recomendacao = "Aumente a atividade física e cuide da alimentação.";
    } else if (imc < 34.9) {
        classificacao = "Obesidade grau I";
        recomendacao = "Recomendamos consultar um profissional de saúde.";
    } else if (imc < 39.9) {
        classificacao = "Obesidade grau II";
        recomendacao = "Procure acompanhamento médico especializado.";
    } else {
        classificacao = "Obesidade grau III";
        recomendacao = "Acompanhamento médico é essencial.";
    }


    const mensagem = `
        Seu IMC: ${imc.toFixed(2)}
        Classificação: ${classificacao}
        Recomendação: ${recomendacao}
    `;

    alert(mensagem);
}
