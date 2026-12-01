// parte 1
const NOTA_MINIMA = 6;

function situacao(nota) {
  if (nota >= NOTA_MINIMA) {
    // console.log("Aprovado");
    return "Aprovado";
  } else if (nota >= 4) {
    // console.log("Exame");
    return "Exame";
  } else {
    // console.log("Reprovado");
    return "Reprovado";
  }
}
// alert(situacao(8));
situacao(8);
situacao(5);
situacao(3);

// parte 2

function aluno(nome) {
  console.log("Olá, " + nome + "!");
}

const botao = document.querySelector('#btnVerificar');
botao.addEventListener('click', function () {
  const nome = document.querySelector('#nome').value;
  const nota = document.querySelector('#nota').value;
  // aluno(nome);
  // situacao(nota);
 alert("Olá, " + nome + "! Situação: " + situacao(nota));
});
