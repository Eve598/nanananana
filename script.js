// MOSTRAR CADASTRO
function mostrarCadastro() {
    document.getElementById("login").style.display = "none";
    document.getElementById("cadastro").style.display = "block";
}

// MOSTRAR LOGIN
function mostrarLogin() {
    document.getElementById("cadastro").style.display = "none";
    document.getElementById("login").style.display = "block";
}

// VALIDAR IDADE (12+)
function validarIdade() {
    const data = document.getElementById("dataNascimento").value;

    if (!data) {
        alert("Preencha a data de nascimento");
        return false;
    }

    const hoje = new Date();
    const nascimento = new Date(data);

    let idade = hoje.getFullYear() - nascimento.getFullYear();

    const mes = hoje.getMonth() - nascimento.getMonth();
    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
        idade--;
    }

    if (idade < 12) {
        alert("Você precisa ter pelo menos 12 anos!");
        return false;
    }

    return true;
}

// LOGIN COM REDIRECIONAMENTO
function fazerLogin(event) {
    event.preventDefault();

    const email = document.getElementById("emailLogin").value;
    const senha = document.getElementById("senhaLogin").value;

    fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, senha })
    })
    .then(res => res.json())
    .then(data => {

        // NÃO TEM CONTA → VAI PRA site_se_nao.html
        if (data.status === "sem_conta") {
            window.location.href = "site_se_nao.html";
        }

        // TEM CONTA → VAI PRA site_se_sim.html
        else if (data.status === "ok") {
            window.location.href = "site_se_sim.html";
        }

        // SENHA ERRADA
        else if (data.status === "senha_errada") {
            document.getElementById("mensagemLogin").innerText = "Senha incorreta!";
        }

        // ERRO GERAL
        else {
            document.getElementById("mensagemLogin").innerText = "Erro ao fazer login.";
        }
    })
    .catch(() => {
        document.getElementById("mensagemLogin").innerText = "Erro de conexão com o servidor.";
    });

    return false;
}

// CADASTRO
function fazerCadastro(event) {
    event.preventDefault();

    if (!validarIdade()) return false;

    const dataNascimento = document.getElementById("dataNascimento").value;
    const email = document.getElementById("emailCadastro").value;
    const senha = document.getElementById("senhaCadastro").value;

    fetch("http://localhost:3000/cadastro", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ dataNascimento, email, senha })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("mensagemCadastro").innerText = data.mensagem || "Cadastro realizado!";
    })
    .catch(() => {
        document.getElementById("mensagemCadastro").innerText = "Erro ao cadastrar.";
    });

    return false;
}