# Tem Bicão!

Jogo de palavras secretas para jogar em família/amigos, de 3 a 20 pessoas, com um celular só. É um PWA: abre em qualquer smartphone pelo navegador, pode ser instalado na tela inicial e funciona sem internet.

As regras são inspiradas no jogo Undercover (Yanstar Studio). Nome, personagens, desenhos, textos, palavras e código são próprios.

## Arquivos

| Arquivo | O que tem |
| --- | --- |
| `js/palavras.js` | Banco de palavras, separado por assunto |
| `js/regras.js` | Sorteio, cartas, vitória e pontos |
| `js/personagens.js` | Desenhos em SVG e iniciais dos jogadores |
| `js/som.js` | Instrumentos criados na hora (surdo, cuíca, berimbau...) e o arranjo de cada momento |
| `sons/` | Vozes sintéticas feitas para o jogo com o modelo aberto Kokoro (licença Apache 2.0) |
| `js/app.js` | Telas e toques |
| `css/estilo.css` | Visual |
| `sw.js` | Faz o jogo funcionar sem internet |
| `manifest.webmanifest` | Nome e ícone na tela inicial |

Não precisa instalar nada nem fazer build: é HTML, CSS e JavaScript puro.

## Acrescentar palavras

Em `js/palavras.js`, escreva uma linha nova dentro da categoria. Comece com a origem (`BR` Brasil, `MU` Mundo, `AM` ambos) e o nível (`1` fácil, `2` médio, `3` difícil) e separe as palavras por vírgula:

    BR1: Coxinha, Risole, Bolinha de queijo, Quibe, Croquete

Qualquer dupla da linha pode ser sorteada, então todas precisam combinar entre si.

## Rodar no computador

    python3 -m http.server 8000

Depois abra http://localhost:8000.

## Publicar

No GitHub: Settings > Pages > Branch `main`, pasta `/ (root)` > Save.
