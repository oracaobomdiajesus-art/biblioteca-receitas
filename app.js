(function () {
  const lista = document.getElementById("lista");
  const detalhe = document.getElementById("detalhe");
  const cartoes = document.getElementById("cartoes");
  const vazio = document.getElementById("vazio");
  const busca = document.getElementById("busca");
  const filtros = document.querySelectorAll(".filtro");
  let tipoAtual = "";

  function esc(t) {
    return String(t || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function semAcento(t) {
    return String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }

  function classeTipo(tipo) {
    return tipo === "Espiritual" ? "espiritual" : "alimenticia";
  }

  function desenharLista() {
    const termo = semAcento(busca.value.trim());
    const itens = RECEITAS.filter(r => {
      if (tipoAtual && r.tipo !== tipoAtual) return false;
      if (!termo) return true;
      const texto = semAcento([r.nome, r.quando, r.porque, r.fonte, (r.passos || []).join(" ")].join(" "));
      return texto.includes(termo);
    });

    cartoes.innerHTML = itens.map(r => `
      <a class="cartao" href="#${esc(r.id)}">
        <span class="cartao-icone" aria-hidden="true">${esc(r.icone || "🌿")}</span>
        <span class="selo ${classeTipo(r.tipo)}">${esc(r.tipo)}</span>
        <h2>${esc(r.nome)}</h2>
        ${r.quando ? `<p class="quando">🕰️ ${esc(r.quando)}</p>` : ""}
      </a>`).join("");
    vazio.hidden = itens.length > 0;
  }

  function linkVideo(url) {
    if (!url) {
      return `<p class="video-pendente">🎬 Link do vídeo em breve.</p>`;
    }
    return `<a class="botao-video" href="${esc(url)}" target="_blank" rel="noopener">▶ Assistir ao vídeo</a>`;
  }

  function desenharDetalhe(r) {
    detalhe.innerHTML = `
      <a href="#" class="voltar">← Voltar para todas as receitas</a>
      <div class="detalhe-cabeca">
        <span class="detalhe-icone" aria-hidden="true">${esc(r.icone || "🌿")}</span>
        <span class="selo ${classeTipo(r.tipo)}">${esc(r.tipo)}</span>
        <h1>${esc(r.nome)}</h1>
      </div>

      ${r.quando ? `<div class="caixa quando-caixa"><strong>Quando fazer:</strong> ${esc(r.quando)}</div>` : ""}

      <section>
        <h2>Como fazer</h2>
        <ol class="passos">${(r.passos || []).map(p => `<li>${esc(p)}</li>`).join("")}</ol>
      </section>

      ${r.porque ? `<section><h2>Por que funciona</h2><p>${esc(r.porque)}</p></section>` : ""}

      <section>
        <h2>Fonte</h2>
        <p>${esc(r.fonte)}</p>
        ${linkVideo(r.video)}
      </section>`;
  }

  function rota() {
    const id = decodeURIComponent(location.hash.slice(1));
    const r = id && RECEITAS.find(x => x.id === id);
    if (r) {
      desenharDetalhe(r);
      lista.hidden = true;
      detalhe.hidden = false;
      document.title = r.nome + " · Biblioteca de Receitas";
    } else {
      lista.hidden = false;
      detalhe.hidden = true;
      document.title = "Biblioteca de Receitas Espirituais e Alimentícias";
    }
    window.scrollTo(0, 0);
  }

  filtros.forEach(b => b.addEventListener("click", () => {
    filtros.forEach(x => x.classList.remove("ativo"));
    b.classList.add("ativo");
    tipoAtual = b.dataset.tipo;
    desenharLista();
  }));
  busca.addEventListener("input", desenharLista);
  window.addEventListener("hashchange", rota);

  desenharLista();
  rota();
})();
