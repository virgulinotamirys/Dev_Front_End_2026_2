function calcular(num1, num2, operacao) {
  switch (operacao) {
    case "+":
      return num1 + num2;
    case "-":
      return num1 - num2;
    case "*":
      return num1 * num2;
    case "/":
      if (num2 == 0) {
        return "Não é possível dividir por zero";
      } else {
        return num1 / num2;
      }
    default:
      return "Operação inválida";
  }
}



// PARTE 2
const botao = document.querySelector('#btnCalcular');
botao.addEventListener('click', function () {
  const num1 = Number(document.querySelector('#num1').value);
  const num2 = Number(document.querySelector('#num2').value);
  const operacao = document.querySelector('#operacao').value;
  alert(num1 + " " + operacao + " " + num2 + " = " + calcular(num1, num2, operacao));
});