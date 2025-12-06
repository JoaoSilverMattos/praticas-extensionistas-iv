const form = document.getElementById("form")
const nome = document.getElementById("nome")
const email = document.getElementById("email")
const senha = document.getElementById("senha")
const confirmasenha = document.getElementById("confirmasenha")

form.addEventListener("submit" , (event) => {
    event.preventDefault();
    checkinputNome();
    checkinputEmail();
    checkinputSenha();
    checkinputConfirmaSenha();

    if (isFormValid()) {
    salvarUsuario();
    alert("Cadastro realizado com sucesso!");
    window.location.href = "login.html";
}

})

function checkinputNome () {
    const nomeValue = nome.value.trim();
    const formItem = nome.parentElement;
    const errorText = formItem.querySelector(".error-text");

    if (nomeValue === "") {
        errorText.innerText = "Preencha um nome!";
        formItem.classList.add("error");
    } else {
        errorText.innerText = "";
        formItem.classList.remove("error");
    }
}

function checkinputEmail () {
    const emailValue = email.value.trim();
    const formItem = email.parentElement;
    const errorText = formItem.querySelector(".error-text");

    if (emailValue === "") {
        errorText.innerText = "Preencha um Email!";
        formItem.classList.add("error");
    } else {
        errorText.innerText = "";
        formItem.classList.remove("error");
    }
}

function checkinputSenha () {
    const senhaValue = senha.value;
    const formItem = senha.parentElement;
    const errorText = formItem.querySelector(".error-text");

    if (senhaValue === "") {
        errorText.innerText = "Preencha uma Senha!";
        formItem.classList.add("error");
    } else if (senhaValue.length < 8){
        errorText.innerText = "A senha precisa ter 8 caracteres.";
        formItem.classList.add("error");
    } else {
        errorText.innerText = "";
        formItem.classList.remove("error");
    }
}

function checkinputConfirmaSenha () {
    const senhaValue = senha.value;
    const confirmasenhaValue = confirmasenha.value;
    const formItem = confirmasenha.parentElement;
    const errorText = formItem.querySelector(".error-text");

    if (confirmasenhaValue === "") {
        errorText.innerText = "Confirme a Senha!";
        formItem.classList.add("error");
    } else if (confirmasenhaValue !== senhaValue){
        errorText.innerText = "As senhas não coincidem!";
        formItem.classList.add("error");
    } else {
        errorText.innerText = "";
        formItem.classList.remove("error");
    }
}

// checa se o form está todo certo
function isFormValid() {
    const formItems = form.querySelectorAll(".input-box");
    for (let item of formItems) {
        if (item.classList.contains("error")) {
            return false;
        }
    }
    return true;
}

// salva no "banco local" (localStorage)
function salvarUsuario() {
    //const usuario = {
        //nome: nome.value.trim(),
        //email: email.value.trim(),
        //senha: senha.value // não recomendado salvar senha real, mas ok pra teste local
    };

    // pega os usuários já salvos
    //let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // adiciona o novo
    //usuarios.push(usuario);

    // salva de volta
    //localStorage.setItem("usuarios", JSON.stringify(usuarios));


    
//}

async function salvarUsuario() {
    const usuario = {
        nome: nome.value.trim(),
        email: email.value.trim(),
        senha: senha.value
    };

    const response = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(usuario)
    });

    const data = await response.json();

    if (!response.ok) {
        alert(data.message || "Erro ao cadastrar");
        return;
    }

    alert("Cadastro realizado com sucesso!");
    window.location.href = "login.html";
}


