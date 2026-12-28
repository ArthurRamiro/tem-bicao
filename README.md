# Tem Bicão!

Jogo de palavras secretas para jogar em família/amigos, de 3 a 20 pessoas, com um celular só. É um PWA: abre em qualquer smartphone pelo navegador, pode ser instalado na tela inicial e funciona sem internet.

As regras são inspiradas no jogo Undercover (Yanstar Studio). Nome, personagens, desenhos, textos, palavras e código são próprios.

## Jogar no celular

Abra este endereço no navegador do celular: **https://arthurramiro.github.io/tem-bicao/**

Dá para jogar direto por ele. Se quiser o ícone do jogo na tela inicial, como um aplicativo, siga os passos do seu celular. Não precisa de App Store nem de Play Store.

### Colocar na tela inicial do iPhone

1. Abra o endereço do jogo no **Safari**.
2. Toque em **Compartilhar** (o quadrado com a seta para cima). Se ele não aparecer, toque antes nos **três pontinhos (•••)**.
3. Role a lista para baixo e toque em **Adicionar à Tela de Início**.
4. Se aparecer a opção **Abrir como app web**, deixe ligada.
5. Toque em **Adicionar**.

### Colocar na tela inicial do Android

1. Abra o endereço do jogo no **Chrome**.
2. Toque nos **três pontinhos (⋮)**, no canto de cima.
3. Toque em **Adicionar à tela inicial** (em alguns celulares aparece **Instalar app**).
4. Se o Chrome perguntar, escolha **Instalar**.
5. Confirme e procure o ícone do Tem Bicão! na tela inicial ou na lista de aplicativos.

### Dicas

- **Abriu dentro do WhatsApp ou do Instagram?** A opção pode não aparecer. Copie o endereço e abra no Safari ou no Chrome.
- **Sem internet:** abra o jogo pelo ícone uma vez com internet. Depois disso ele funciona sem conexão.
- **Atualizar:** abra o jogo com internet, espere uns 10 segundos, feche por completo e abra de novo.

## Arquivos

| Arquivo | O que tem |
| --- | --- |
| `js/palavras.js` | Banco de palavras, separado por assunto |
| `js/regras.js` | Sorteio, cartas, vitória e pontos |
| `js/personagens.js` | Desenhos em SVG e iniciais dos jogadores |
| `js/som.js` | Efeitos sonoros curtos, criados na hora (marimba, pandeiro, surdo) |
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
