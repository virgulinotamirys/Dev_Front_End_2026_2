// Exemplo Inspecionar e arquivo externo JavaScript
console.log("hello world");

var valor = 50 + 10;
console.log(valor);

var num1 = 50;
var num2 = 10;
var resSoma = num1 + num2;
// console.log(resSoma);
console.log("o resultado da soma é:" + resSoma);

// booleanos
var bool1 = true;
var bool2 = false;
console.log(bool1 && bool2);

var nome = "Tamirys";
var sobrenome = "Virgulino";
console.log("O nome é " + nome + " " + sobrenome);


// Funções
function calculo(n1, n2) {
    return n1 - n2;
}
console.log("o resultado do cálculo é: " + calculo(5, 10));

// eventos
// onclick
function subscribe() {
    document.getElementById("subscribe").innerHTML = "Inscrição realizada com sucesso";
}

function onLoad() {
    if (navigator.cookieEnabled == true) {
        alert("Cookies são permitidos")
    }
    else {
        alert("Cookies não são permitidos")
    }
}

function changeText() {
    var x = document.getElementById("nome");
    x.value = x.value.toUpperCase();
}

// over and out
function mOver(obj) {
    obj.innerHTML = "Entrar"
}

function mOut(obj) {
    obj.innerHTML = "Sair"
}

// down and up
function mDown(obj) {
    obj.style.backgroundColor = "#1ec5e5";
    obj.innerHTML = "Solte o clique"
}

function mUp(obj) {
    obj.style.backgroundColor = "#D94A38";
    obj.innerHTML = "Obrigado"
}

//JSON
const obj = [
    {
        "nome": "Tamirys",
        "idade": 31,
        "professora": true,
        "detalhes": {
            "empresa": "Unitins"
        },
        "disciplinas": [
            "mineração de dados",
            "desenvolvimento fron-end"
        ]
    },
    {
        "nome": "Maria",
        "idade": 30,
        "professora": false,
        "detalhes": {
            "empresa": null
        },
        "disciplinas": [
            null,
        ]
    }
]

console.log(obj)
// converter objeto para json
const jsonData = JSON.stringify(obj)
console.log(jsonData)

// converter json para objeto
const objData = JSON.parse(jsonData);
console.log(objData)

objData.map((pessoa) => {
    console.log(pessoa.nome)
})

