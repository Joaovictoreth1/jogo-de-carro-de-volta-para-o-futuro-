# jogo-de-carro-de-volta-para-o-futuro-

Sunset Race é um jogo de corrida em navegador com um DeLorean.
Não é necessário instalar dependências ou compilar.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Abra [o jogo](http://127.0.0.1:8080/front%20do%20site.html). O recorde
fica no navegador quando o armazenamento local está disponível; ele não
é compartilhado entre dispositivos.

## Validação

Com Node.js e Python 3 instalados:

```sh
npm ci
npx playwright install chromium
npm run check
npm test
```

O Playwright abre o jogo com teclado em desktop e em um viewport tátil
de 360 px, verifica o HUD, pausa, retoma e espera o resultado de uma corrida.
O jogo e o teste precisam de acesso ao CDN do Three.js.
