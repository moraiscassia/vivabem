# VivaBem

[Experimentar o VivaBem](https://moraiscassia.github.io/vivabem/)

Criei o VivaBem em julho de 2025 para praticar JavaScript em um site de quatro páginas sobre hábitos cotidianos. Depois de trabalhar com páginas estáticas em HTML e CSS, passei a explorar o que acontece quando alguém clica em um botão, preenche um campo ou muda a ordem de uma lista.

## Como experimentar

Baixe o projeto com as pastas `css` e `js` e abra [index.html](index.html) no navegador. O site roda localmente, sem instalação de dependências.

1. Em [Hábitos](habitos.html), passe o mouse sobre a tabela e alterne a ordem da lista. O JavaScript reorganiza os itens na própria página.
2. Na [Calculadora](calculadora.html), digite 12 em N1 e 3 em N2. A divisão retorna 4. Troque o segundo valor por zero para testar a validação. A página também reúne porcentagem, potência, fatorial e cálculo de IMC.
3. Em [Opinião](opiniao.html), selecione “Outros” para abrir um campo extra. Tente enviar o formulário com esse campo em branco para ver a mensagem de validação.

O formulário é uma demonstração local. A confirmação aparece no navegador e as respostas não são armazenadas.

## Onde está a lógica

O arquivo [codigo.js](js/codigo.js) reúne os eventos, os cálculos e as validações. As quatro páginas compartilham a mesma [folha de estilo](css/estilo.css).
