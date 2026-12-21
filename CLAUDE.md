# Seleção de Bíblias e marca-páginas

Página estática para o cliente (André) escolher entre 19 Bíblias (01–15 têm marca-página; 16–19 não) e enviar o resumo pelo WhatsApp (ao grupo em que está com o Bruno).

- HTML, CSS e JS puros. Sem framework, build, login, backend ou banco.
- Mobile primeiro (funcionar em 360px sem rolagem lateral). Grade: 1 / 2 / 3 colunas.
- `produtos.js` é o único arquivo que muda no dia a dia.
- Fotos: `imagens/biblias/01.jpg`…`19.jpg` e `imagens/marcadores/01.jpg`…`15.jpg`, ~1000px de largura e menos de 200 KB. Foto ausente mostra "Foto em breve".
- Visual: identidade Bruno Biazutto em versão clara (fundo #F5F5F7, texto #111114, destaque #4F46E5, Clash Display + Satoshi via Fontshare, sem logo/nome no topo, botão "Enviar para Bruno", botões em pílula), cards brancos 18px, fotos das capas abertas na proporção original (672×465) com `object-fit: contain`.
- WhatsApp por `<a href>` (nunca `window.open`), em `wa.me/?text=` sem número: o cliente escolhe a conversa ou o grupo. Itens na ordem dos IDs; categoria vazia = "Nenhum"; seção Observações omitida se vazia.
- Seleção e observação salvas em `localStorage`.
- Fotos recebidas ficam em `originais/` (fora do git).
- Publicação: GitHub Pages, branch `main`, pasta raiz.

## Publicado
https://biazutto.github.io/selecao-biblias/ (repo biazutto/selecao-biblias). Alterações: commit e push na `main`, só com confirmação.

## Pendências
- [x] `CONFIG.whatsapp` vazio (escolhe na hora)
- [ ] Conferir nomes e cores (09–11 e 13–15 sem cor)
- [x] 30 fotos em `imagens/`
