const COLUNAS = {

  professores: [
    { chave: "id", titulo: "ID" },
    { chave: "nome", titulo: "Nome" },
    { chave: "email", titulo: "E-mail" },
    { chave: "disciplina", titulo: "Disciplina" },
  ],


  alunos: [
    { chave: "id", titulo: "ID" },
    { chave: "nome", titulo: "Nome" },
    { chave: "email", titulo: "E-mail" },
    { chave: "telefone", titulo: "Telefone" },
  ],

  cursos: [
    { chave: "id_curso", titulo: "ID" },
    { chave: "nome_curso", titulo: "Curso" },
    { chave: "carga_horaria", titulo: "Carga Horária" },
    { chave: "professor", titulo: "Professor" },
    { chave: "disciplinas", titulo: "Disciplinas" }
  ],

  disciplinas: [
    { chave: "id_disciplina", titulo: "ID" },
    { chave: "nome_disciplina", titulo: "Disciplina" },
    { chave: "carga_horaria", titulo: "Carga Horária" },
    { chave: "curso", titulo: "Curso" },
    { chave: "professor", titulo: "Professor" },
  ],

  matriculas: [
    { chave: "id_matricula", titulo: "ID" },
    { chave: "data_matricula", titulo: "Data" },
    { chave: "situacao", titulo: "Situação" },
    { chave: "aluno", titulo: "Aluno" },
    { chave: "curso", titulo: "Curso" },
  ],

  notas: [
    { chave: "id_nota", titulo: "ID" },
    { chave: "nota", titulo: "Nota" },
    { chave: "tipo_avaliacao", titulo: "Avaliação" },
    { chave: "aluno", titulo: "Aluno" },
    { chave: "disciplina", titulo: "Disciplina" },
  ],

  presencas: [
    { chave: "id_presenca", titulo: "ID" },
    { chave: "data_aula", titulo: "Data" },
    { chave: "presente", titulo: "Presente" },
    { chave: "aluno", titulo: "Aluno" },
    { chave: "disciplina", titulo: "Disciplina" },
  ],

  telefones: [
    { chave: "id_telefone", titulo: "ID" },
    { chave: "dono", titulo: "Pertence a" },
    { chave: "numero_pessoal", titulo: "Pessoal" },
    { chave: "numero_profissional", titulo: "Profissional" },
  ],

  emails: [
    { chave: "id_email", titulo: "ID" },
    { chave: "dono", titulo: "Pertence a" },
    { chave: "email_pessoal", titulo: "Pessoal" },
    { chave: "email_profissional", titulo: "Profissional" },
  ],

  enderecos: [
    { chave: "id_endereco", titulo: "ID" },
    { chave: "dono", titulo: "Pertence a" },
    { chave: "rua", titulo: "Rua" },
    { chave: "numero", titulo: "Nº" },
    { chave: "bairro", titulo: "Bairro" },
    { chave: "cidade", titulo: "Cidade" },
    { chave: "estado", titulo: "UF" },
  ],

};

const TITULOS = {

  professores: {
    lista: "Professores",
    form: "Novo professor"
  },


  alunos: {
    lista: "Alunos",
    form: "Novo aluno"
  },

  cursos: {
    lista: "Cursos",
    form: "Novo curso"
  },

  disciplinas: {
    lista: "Disciplinas",
    form: "Nova disciplina"
  },

  matriculas: {
    lista: "Matrículas",
    form: "Nova matrícula"
  },

  notas: {
    lista: "Notas",
    form: "Nova nota"
  },

  presencas: {
    lista: "Presenças",
    form: "Nova presença"
  },

  telefones: {
    lista: "Telefones",
    form: "Novo telefone"
  },

  emails: {
    lista: "Emails",
    form: "Novo email"
  },

  enderecos: {
    lista: "Endereços",
    form: "Novo endereço"
  },

};

const CAMPOS = {

  professores: [
    { nome: "nome", rotulo: "Nome", obrigatorio: true },
    { nome: "email", rotulo: "E-mail", tipo: "email" },
    { nome: "disciplina", rotulo: "Disciplina" },
  ],


  alunos: [
    { nome: "nome", rotulo: "Nome", obrigatorio: true },
    { nome: "email", rotulo: "E-mail", tipo: "email" },
    { nome: "telefone", rotulo: "Telefone" },
  ],

  cursos: [
    {
      nome: "nome_curso",
      rotulo: "Curso",
      obrigatorio: true
    },
    {
      nome: "carga_horaria",
      rotulo: "Carga Horária"
    },
    {
      nome: "id_professor",
      rotulo: "Professor",
      tipo: "select",
      origem: "professores",
      obrigatorio: true
    },
    {
      nome: "disciplinas",
      rotulo: "Disciplinas",
      tipo: "multiselect",
      origem: "disciplinas"
    },
  ],

  disciplinas: [
    {
      nome: "nome_disciplina",
      rotulo: "Disciplina",
      obrigatorio: true
    },
    {
      nome: "carga_horaria",
      rotulo: "Carga Horária"
    },
    {
      nome: "id_curso",
      rotulo: "Curso",
      tipo: "select",
      origem: "cursos",
      obrigatorio: true
    },
    {
      nome: "id_professor",
      rotulo: "Professor",
      tipo: "select",
      origem: "professores",
      obrigatorio: true
    },
  ],

  matriculas: [
    {
      nome: "data_matricula",
      rotulo: "Data Matrícula",
      tipo: "date",
      obrigatorio: true
    },

    {
      nome: "situacao",
      rotulo: "Situação",
      obrigatorio: true
    },

    {
      nome: "id_aluno",
      rotulo: "Aluno",
      tipo: "select",
      origem: "alunos",
      obrigatorio: true
    },

    {
      nome: "id_curso",
      rotulo: "Curso",
      tipo: "select",
      origem: "cursos",
      obrigatorio: true
    },
  ],

  notas: [
    {
      nome: "nota",
      rotulo: "Nota",
      obrigatorio: true
    },

    {
      nome: "tipo_avaliacao",
      rotulo: "Avaliação",
      obrigatorio: true
    },

    {
      nome: "id_aluno",
      rotulo: "Aluno",
      tipo: "select",
      origem: "alunos",
      obrigatorio: true
    },

    {
      nome: "id_disciplina",
      rotulo: "Disciplina",
      tipo: "select",
      origem: "disciplinas",
      obrigatorio: true
    },
  ],

  presencas: [
    {
      nome: "data_aula",
      rotulo: "Data Aula",
      tipo: "date",
      obrigatorio: true
    },

    {
      nome: "presente",
      rotulo: "Presente",
      obrigatorio: true
    },

    {
      nome: "id_aluno",
      rotulo: "Aluno",
      tipo: "select",
      origem: "alunos",
      obrigatorio: true
    },

    {
      nome: "id_disciplina",
      rotulo: "Disciplina",
      tipo: "select",
      origem: "disciplinas",
      obrigatorio: true
    },
  ],

  telefones: [
    { nome: "dono", rotulo: "Pertence a", tipo: "dono", obrigatorio: true },
    { nome: "numero_pessoal", rotulo: "Telefone Pessoal", obrigatorio: true, dica: "(51) 99999-0001" },
    { nome: "numero_profissional", rotulo: "Telefone Profissional", dica: "(51) 3333-4444" },
  ],

  emails: [
    { nome: "dono", rotulo: "Pertence a", tipo: "dono", obrigatorio: true },
    { nome: "email_pessoal", rotulo: "Email Pessoal", tipo: "email", obrigatorio: true },
    { nome: "email_profissional", rotulo: "Email Profissional", tipo: "email" },
  ],

  enderecos: [
    { nome: "dono", rotulo: "Pertence a", tipo: "dono", obrigatorio: true },
    { nome: "rua", rotulo: "Rua", obrigatorio: true },
    { nome: "numero", rotulo: "Número" },
    { nome: "bairro", rotulo: "Bairro" },
    { nome: "cidade", rotulo: "Cidade", obrigatorio: true },
    { nome: "estado", rotulo: "Estado (UF)", obrigatorio: true, maximo: 2, dica: "RS" },
    { nome: "cep", rotulo: "CEP", dica: "00000-000" },
    { nome: "complemento", rotulo: "Complemento" },
  ],

};

const elementoStatus = document.getElementById("status");
const elementoTituloLista = document.getElementById("titulo-lista");
const elementoTituloFormulario = document.getElementById("titulo-formulario");
const elementoCabecalho = document.getElementById("cabecalho");
const elementoCorpo = document.getElementById("corpo");
const elementoCampos = document.getElementById("campos");
const formulario = document.getElementById("formulario");
const mensagemFormulario = document.getElementById("mensagem-formulario");
const botaoRecarregar = document.getElementById("botao-recarregar");
const abas = document.querySelectorAll(".aba");
const avisoEdicao = document.getElementById("aviso-edicao");
const botaoCancelar = document.getElementById("botao-cancelar");
const botaoSalvar = formulario.querySelector("button[type=submit]");

// Telefones, emails e endereços pertencem a um aluno ou a um professor.
const TIPOS_CONTATO = ["telefones", "emails", "enderecos"];


let tipoAtual = "professores";
let idEditando = null;

async function buscar(tipo) {
  const resposta = await fetch(`/api/${tipo}`);

  if (!resposta.ok) {
    const corpo = await resposta.json().catch(() => ({}));
    throw new Error(corpo.erro || `HTTP ${resposta.status}`);
  }

  return resposta.json();
}

async function carregar(tipo, { manterMensagem = false } = {}) {

  tipoAtual = tipo;

  // O formulário é recriado a cada carga, então a edição em andamento termina aqui.
  // Sem isso, trocar de aba e salvar enviaria um PUT para o ID da aba anterior.
  sairDaEdicao();

  elementoTituloLista.textContent =
    TITULOS[tipo].lista;

  elementoTituloFormulario.textContent =
    TITULOS[tipo].form;

  if (!manterMensagem) {
    limparMensagem();
  }

  await renderizarFormulario(tipo);

  renderizarCabecalho(tipo);

  elementoCorpo.innerHTML = "";

  elementoStatus.classList.remove("erro");

  elementoStatus.textContent = "Carregando...";

  try {

    const dados = await buscar(tipo);

    renderizarLinhas(tipo, dados);

    elementoStatus.textContent =
      `${dados.length} registro(s) carregado(s).`;

  } catch (erro) {

    elementoStatus.textContent =
      `Falha ao carregar: ${erro.message}`;

    elementoStatus.classList.add("erro");
  }
}

function renderizarCabecalho(tipo) {

  elementoCabecalho.innerHTML = "";

  for (const coluna of COLUNAS[tipo]) {

    const th = document.createElement("th");

    th.textContent = coluna.titulo;

    elementoCabecalho.appendChild(th);
  }

  const thAcoes = document.createElement("th");

  thAcoes.textContent = "Ações";

  elementoCabecalho.appendChild(thAcoes);
}

function renderizarLinhas(tipo, dados) {

  elementoCorpo.innerHTML = "";

  if (!dados.length) {

    const tr = document.createElement("tr");

    const td = document.createElement("td");

    td.colSpan = COLUNAS[tipo].length + 1;

    td.className = "vazio";

    td.textContent = "Nenhum registro encontrado.";

    tr.appendChild(td);

    elementoCorpo.appendChild(tr);

    return;
  }

  for (const item of dados) {

    const tr = document.createElement("tr");

    for (const coluna of COLUNAS[tipo]) {

      const td = document.createElement("td");

      const valor = item[coluna.chave];

      td.textContent =
        valor === null || valor === undefined || valor === ""
          ? "—"
          : valor;

      tr.appendChild(td);
    }

    // =====================================
    // AÇÕES
    // =====================================

    const tdAcoes = document.createElement("td");

    tdAcoes.className = "acoes-tabela";

    const botaoEditar =
      document.createElement("button");

    botaoEditar.textContent = "Editar";

    botaoEditar.className = "botao-acao";

    botaoEditar.setAttribute(
      "aria-label",
      `Editar registro ${obterId(item)}`
    );

    botaoEditar.onclick = () =>
      editarRegistro(item, tr);

    const botaoExcluir =
      document.createElement("button");

    botaoExcluir.textContent = "Excluir";

    botaoExcluir.className = "botao-acao perigo";

    botaoExcluir.setAttribute(
      "aria-label",
      `Excluir registro ${obterId(item)}`
    );

    botaoExcluir.onclick = () =>
      excluirRegistro(item);

    tdAcoes.appendChild(botaoEditar);

    tdAcoes.appendChild(botaoExcluir);

    tr.appendChild(tdAcoes);

    elementoCorpo.appendChild(tr);
  }
}

async function renderizarFormulario(tipo) {

  elementoCampos.innerHTML = "";

  for (const campo of CAMPOS[tipo]) {

    const wrapper = document.createElement("div");

    wrapper.className = "campo";

    const label = document.createElement("label");

    label.htmlFor = `campo-${campo.nome}`;

    label.textContent =
      campo.rotulo + (campo.obrigatorio ? " *" : "");

    wrapper.appendChild(label);

    if (campo.tipo === "dono") {

      const select = document.createElement("select");

      select.id = `campo-${campo.nome}`;
      select.name = campo.nome;
      select.required = true;

      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = "Selecione aluno ou professor...";
      select.appendChild(placeholder);

      try {

        const [alunos, professores] = await Promise.all([
          buscar("alunos"),
          buscar("professores"),
        ]);

        select.appendChild(criarGrupoDono("Alunos", "aluno", alunos));
        select.appendChild(criarGrupoDono("Professores", "professor", professores));

      } catch (erro) {

        const option = document.createElement("option");
        option.disabled = true;
        option.textContent = `Erro ao carregar: ${erro.message}`;
        select.appendChild(option);
      }

      wrapper.appendChild(select);

    } else if (campo.tipo === "select" || campo.tipo === "multiselect") {

      const select = document.createElement("select");

      select.id = `campo-${campo.nome}`;

      select.name = campo.nome;

      if (campo.tipo === "multiselect") {
        select.multiple = true;
      }

      if (campo.obrigatorio) {
        select.required = true;
      }

      if (campo.tipo !== "multiselect") {

        const placeholder = document.createElement("option");

        placeholder.value = "";

        placeholder.textContent = "Selecione...";

        select.appendChild(placeholder);
      }
      try {

        const itens = await buscar(campo.origem);

        for (const item of itens) {

          const option = document.createElement("option");

          option.value =
            item.id ??
            item.id_curso ??
            item.id_disciplina ??
            item.id_matricula ??
            item.id_nota ??
            item.id_presenca ??
            item.id_telefone ??
            item.id_email ??
            item.id_endereco;

          option.textContent =
            rotuloItem(campo.origem, item);

          select.appendChild(option);
        }

      } catch (erro) {

        const option = document.createElement("option");

        option.disabled = true;

        option.textContent =
          `Erro ao carregar: ${erro.message}`;

        select.appendChild(option);
      }

      wrapper.appendChild(select);

    } else {

      const input = document.createElement("input");

      input.type = campo.tipo || "text";

      input.id = `campo-${campo.nome}`;

      input.name = campo.nome;

      if (campo.obrigatorio) {
        input.required = true;
      }

      if (campo.dica) {
        input.placeholder = campo.dica;
      }

      if (campo.maximo) {
        input.maxLength = campo.maximo;
      }

      wrapper.appendChild(input);
    }

    elementoCampos.appendChild(wrapper);
  }
}

function criarGrupoDono(titulo, prefixo, itens) {

  const grupo = document.createElement("optgroup");

  grupo.label = titulo;

  for (const item of itens) {

    const option = document.createElement("option");

    option.value = `${prefixo}:${item.id}`;

    option.textContent = `${item.nome} (id ${item.id})`;

    grupo.appendChild(option);
  }

  return grupo;
}

function obterId(item) {

  return (
    item.id ??
    item.id_curso ??
    item.id_disciplina ??
    item.id_matricula ??
    item.id_nota ??
    item.id_presenca ??
    item.id_telefone ??
    item.id_email ??
    item.id_endereco
  );
}

function sairDaEdicao() {

  idEditando = null;

  avisoEdicao.hidden = true;
  avisoEdicao.textContent = "";
  botaoCancelar.hidden = true;
  botaoSalvar.textContent = "Cadastrar";

  document
    .querySelectorAll("#corpo tr.editando")
    .forEach((linha) => linha.classList.remove("editando"));

  const dono = formulario.elements["dono"];

  if (dono) {
    dono.disabled = false;
  }
}

function rotuloItem(origem, item) {

  if (origem === "professores") {
    return `${item.nome} (id ${item.id})`;
  }

  if (origem === "turmas") {
    return `${item.codigo} - ${item.nome}`;
  }

  if (origem === "cursos") {
    return `${item.nome_curso} (id ${item.id_curso})`;
  }

  if (origem === "disciplinas") {
    return `${item.nome_disciplina} (id ${item.id_disciplina})`;
  }

  if (origem === "alunos") {
    return `${item.nome} (id ${item.id})`;
  }

  return "Registro";
}

function limparMensagem() {

  mensagemFormulario.textContent = "";

  mensagemFormulario.classList.remove(
    "sucesso",
    "erro"
  );
}
function editarRegistro(item, linha) {

  sairDaEdicao();

  idEditando = obterId(item);

  for (const campo of CAMPOS[tipoAtual]) {

    const elemento =
      formulario.elements[campo.nome];

    if (!elemento) continue;

    if (campo.tipo === "dono") {

      // O dono não muda na edição: o campo só mostra a quem o registro pertence.
      elemento.value = item.id_aluno
        ? `aluno:${item.id_aluno}`
        : `professor:${item.id_professor}`;

      elemento.disabled = true;

      continue;
    }

    elemento.value =
      item[campo.nome] ?? "";
  }

  const complemento = item.dono ? ` — pertence a ${item.dono}` : "";

  elementoTituloFormulario.textContent =
    `Editar ${TITULOS[tipoAtual].lista}`;

  avisoEdicao.textContent =
    `Editando o registro nº ${idEditando}${complemento}`;

  avisoEdicao.hidden = false;

  botaoCancelar.hidden = false;

  botaoSalvar.textContent = "Salvar alterações";

  if (linha) {
    linha.classList.add("editando");
  }

  limparMensagem();

  formulario.scrollIntoView({ behavior: "smooth", block: "center" });

  const primeiro = formulario.querySelector(
    "input:not([disabled]), select:not([disabled])"
  );

  if (primeiro) {
    primeiro.focus({ preventScroll: true });
  }
}

function cancelarEdicao() {

  sairDaEdicao();

  formulario.reset();

  elementoTituloFormulario.textContent =
    TITULOS[tipoAtual].form;

  limparMensagem();
}


async function excluirRegistro(item) {

  const id =
    item.id ||
    item.id_curso ||
    item.id_disciplina ||
    item.id_matricula ||
    item.id_nota ||
    item.id_presenca ||
    item.id_telefone ||
    item.id_email ||
    item.id_endereco;

  const confirmar = confirm(
    `Deseja excluir o registro nº ${id}` +
    (item.dono ? ` (${item.dono})` : "") + "?"
  );

  if (!confirmar) return;

  try {

    const resposta = await fetch(
      `/api/${tipoAtual}/${id}`,
      {
        method: "DELETE"
      }
    );

    if (!resposta.ok) {
      const corpo = await resposta.json().catch(() => ({}));
      throw new Error(corpo.erro || `HTTP ${resposta.status}`);
    }

    await carregar(tipoAtual);

  } catch (erro) {

    alert(`Erro ao excluir: ${erro.message}`);

    console.error(erro);
  }
}

async function enviarFormulario(evento) {

  evento.preventDefault();

  limparMensagem();

  const dados = {};

  for (const campo of CAMPOS[tipoAtual]) {

    const elemento =
      formulario.elements[campo.nome];

    let valor;

    if (campo.tipo === "multiselect") {

      valor =
        [...elemento.selectedOptions]
          .map(option => option.value);

    } else {

      valor = elemento.value.trim();
    }

    if (campo.obrigatorio && !valor) {

      mensagemFormulario.textContent =
        `Preencha ${campo.rotulo}.`;

      mensagemFormulario.classList.add("erro");

      elemento.focus();

      return;
    }

    if (campo.tipo === "dono") {

      const [tipoDono, idDono] = valor.split(":");

      dados[tipoDono === "aluno" ? "id_aluno" : "id_professor"] =
        Number(idDono);

      continue;
    }

    // Ao editar um contato, campo vazio precisa ser enviado para poder apagar o valor.
    const enviarVazio =
      idEditando && TIPOS_CONTATO.includes(tipoAtual);

    if (
      (valor !== "" || enviarVazio) &&
      (!Array.isArray(valor) || valor.length > 0)
    ) {
      dados[campo.nome] = valor;
    }
  }

  const botao =
    formulario.querySelector(
      "button[type=submit]"
    );

  botao.disabled = true;

  try {

    const resposta = await fetch(

      idEditando
        ? `/api/${tipoAtual}/${idEditando}`
        : `/api/${tipoAtual}`,

      {

        method:
          idEditando ? "PUT" : "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(dados),
      }
    );

    const corpo =
      await resposta.json().catch(() => ({}));

    if (!resposta.ok) {

      throw new Error(
        corpo.erro ||
        `HTTP ${resposta.status}`
      );
    }

    mensagemFormulario.textContent =
      idEditando
        ? "Atualizado com sucesso."
        : "Cadastrado com sucesso.";

    mensagemFormulario.classList.add(
      "sucesso"
    );

    formulario.reset();

    sairDaEdicao();

    elementoTituloFormulario.textContent =
      TITULOS[tipoAtual].form;

    await carregar(tipoAtual, { manterMensagem: true });

  } catch (erro) {

    mensagemFormulario.textContent =
      erro.message;

    mensagemFormulario.classList.add(
      "erro"
    );

  } finally {

    botao.disabled = false;
  }
}


abas.forEach((aba) => {

  aba.addEventListener("click", () => {

    abas.forEach((a) =>
      a.classList.remove("ativa")
    );

    aba.classList.add("ativa");

    carregar(aba.dataset.tipo);
  });
});

botaoRecarregar.addEventListener(
  "click",
  () => carregar(tipoAtual)
);

formulario.addEventListener(
  "submit",
  enviarFormulario
);

botaoCancelar.addEventListener("click", cancelarEdicao);

carregar("professores");