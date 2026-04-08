document.getElementById("formAdocao").addEventListener("submit", function (e) {
  e.preventDefault();

  let nome = document.getElementById("nome").value;
  let email = document.getElementById("email").value;
  let telefone = document.getElementById("telefone").value;
  let cpf = document.getElementById("cpf").value;
  let idade = document.getElementById("idade").value;
  let cidade = document.getElementById("cidade").value;
  let moradia = document.getElementById("moradia").value;
  let quintal = document.querySelector('input[name="quintal"]:checked');
  let pets = document.querySelector('input[name="pets"]:checked');
  let horas = document.getElementById("horas").value;
  let motivo = document.getElementById("motivo").value;
  let termo = document.getElementById("termo").checked;
  let permite = document.querySelector('input[name="permite"]:checked');
  let seguro = document.querySelector('input[name="seguro"]:checked');
  let campoExtra = document.getElementById("campoExtra");

  if (nome.length < 3) return alert("Nome inválido.");

  if (!email.includes("@")) return alert("Email inválido.");

  if (telefone.length < 8) return alert("Telefone deve ter pelo menos 8 dígitos");

  if (cpf === "") return alert("CPF é obrigatório");

  if (idade < 18) return alert("Você deve ter 18 anos ou mais");

  if (cidade === "") return alert("Cidade é obrigatória");

  if (moradia === "") return alert("Moradia é obrigatória");

  if (!quintal) alert("É obrigatório informar se possui quintal");

  if (!pets) alert("É obrigatório informar se já teve pets antes");

  if (horas === isNaN) alert("As horas deve ser um número válido");

  if (motivo.length < 10) alert("Motivo deve ter pelo menos 10 caracteres");

  if (!termo) alert("Você deve aceitar os termos");

  if (moradia === "apartamento" && !permite) {
    return alert("Informe se o apartamento permite animais.");
  }

  if (moradia === "casa" && !seguro) {
    return alert("Informe se o quintal é seguro.");
  }

  if (horas > 8) alert("O animal não pode ficar mais de 8 horas sozinho.");

  if (pets.value === "nao") alert("Como você nunca teve pet, poderá haver acompanhamento da ONG.");

  if (!termo) alert("Você deve aceitar os termos para prosseguir.");

    if (moradia === "apartamento") {
        campoExtra.innerHTML = `
            <label>O apartamento permite animais?</label>
            <input type="radio" name="permite" value="sim">Sim
            <input type="radio" name="permite" value="nao">Não
        `;
    } 
    else if (moradia === "casa") {
        campoExtra.innerHTML = `
            <label>O quintal é seguro?</label>
            <input type="radio" name="quintalSeguro" value="sim">Sim
            <input type="radio" name="quintalSeguro" value="nao">Não
        `;
    } 
    else {
        campoExtra.innerHTML = "";
    }

  document.getElementById("resultado").innerHTML = "Cadastro realizado com sucesso!";


});

