const CHAVE = "selecao-biblias";
const $ = (id) => document.getElementById(id);

const salvo = carregar();
const biblias = new Set(salvo.biblias);
const marcadores = new Set(salvo.marcadores);

function carregar() {
  const vazio = { biblias: [], marcadores: [], obs: "" };
  try {
    return { ...vazio, ...JSON.parse(localStorage.getItem(CHAVE)) };
  } catch {
    return vazio;
  }
}

function salvar() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify({
      biblias: [...biblias], marcadores: [...marcadores], obs: $("obs").value
    }));
  } catch { /* navegação privada: segue sem salvar */ }
}

function criar(tag, props = {}, ...filhos) {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...filhos);
  return el;
}

const semFoto = () => criar("span", { className: "sem-foto", textContent: "Foto em breve" });

function imagem(src, alt, aoFalhar) {
  const img = criar("img", { alt, loading: "lazy", decoding: "async" });
  img.addEventListener("error", () => {
    img.replaceWith(semFoto());
    if (aoFalhar) aoFalhar();
  });
  img.src = src;
  return img;
}

function checkbox(classe, id, conjunto) {
  const input = criar("input", { type: "checkbox", className: classe, checked: conjunto.has(id) });
  input.dataset.id = id;
  input.addEventListener("change", () => {
    input.checked ? conjunto.add(id) : conjunto.delete(id);
    atualizar();
  });
  return input;
}

const descricao = (d) => d.cor ? `${d.nome} (${d.cor})` : d.nome;

function card(d) {
  const titulo = [d.id, d.nome, d.cor].filter(Boolean).join(" · ");

  const biblia = criar("label", { className: "biblia" },
    criar("div", { className: "foto" },
      imagem(d.biblia, `Bíblia ${titulo}`),
      criar("span", { className: "selo", textContent: "✓", ariaHidden: "true" })),
    criar("div", { className: "info" },
      criar("h2", { textContent: titulo }),
      criar("span", { className: "check" },
        checkbox("chk-biblia", d.id, biblias), "Quero esta Bíblia")));

  if (!d.marcador) return criar("li", { className: "card" }, biblia);

  const mini = criar("button", { type: "button", className: "mini" });
  mini.setAttribute("aria-label", `Ampliar marca-página ${titulo}`);
  mini.append(imagem(d.marcador, "", () => { mini.disabled = true; }));
  mini.addEventListener("click", () => {
    $("lightbox-img").src = d.marcador;
    $("lightbox-img").alt = `Marca-página ${titulo}`;
    $("lightbox").showModal();
  });

  const faixa = criar("div", { className: "marcador" },
    mini,
    criar("label", {},
      criar("span", { textContent: "Marca Página" }),
      criar("span", { className: "check" },
        checkbox("chk-marcador", d.id, marcadores), "Quero este marca-página")));

  return criar("li", { className: "card" }, biblia, faixa);
}

const escolhidos = (conjunto) =>
  DESIGNS.filter((d) => conjunto.has(d.id)).sort((a, b) => a.id.localeCompare(b.id));

function mensagem() {
  const secao = (titulo, itens) => [
    `*${titulo} (${itens.length})*`,
    ...(itens.length ? itens.map((d) => `• ${d.id} – ${descricao(d)}`) : ["Nenhum"])
  ];
  const linhas = [
    `*${CONFIG.titulo}*`,
    `Cliente: ${CONFIG.cliente}`,
    "",
    ...secao("Bíblias", escolhidos(biblias)),
    "",
    ...secao("Marca-páginas", escolhidos(marcadores))
  ];
  const obs = $("obs").value.trim();
  if (obs) linhas.push("", "*Observações*", obs);
  return linhas.join("\n");
}

function atualizar() {
  const b = escolhidos(biblias).length;
  const m = escolhidos(marcadores).length;
  $("contador").textContent =
    `${b} ${b === 1 ? "Bíblia" : "Bíblias"} · ${m} ${m === 1 ? "marca-página" : "marca-páginas"}`;

  const botao = $("enviar");
  if (b + m) {
    botao.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem())}`;
    botao.removeAttribute("aria-disabled");
  } else {
    botao.removeAttribute("href");
    botao.setAttribute("aria-disabled", "true");
  }
  salvar();
}

function definirTodos(classe, conjunto, marcar) {
  document.querySelectorAll(`.${classe}`).forEach((input) => {
    input.checked = marcar;
    marcar ? conjunto.add(input.dataset.id) : conjunto.delete(input.dataset.id);
  });
  atualizar();
}

document.title = CONFIG.titulo;
$("titulo").textContent = CONFIG.titulo;
$("lista").append(...DESIGNS.map(card));
$("obs").value = salvo.obs;

$("obs").addEventListener("input", atualizar);
$("todas-biblias").addEventListener("click", () => definirTodos("chk-biblia", biblias, true));
$("todos-marcadores").addEventListener("click", () => definirTodos("chk-marcador", marcadores, true));
$("limpar").addEventListener("click", () => {
  definirTodos("chk-biblia", biblias, false);
  definirTodos("chk-marcador", marcadores, false);
});
$("fechar").addEventListener("click", () => $("lightbox").close());
$("lightbox").addEventListener("click", (e) => {
  if (e.target === $("lightbox")) $("lightbox").close();
});

atualizar();
