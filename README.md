# Battle Dragon ⚔️

Jogo de RPG por turnos desenvolvido em HTML, CSS e JavaScript puro. O jogador controla um Cavaleiro em uma batalha épica contra um Dragão.

## Como jogar

1. Abra o arquivo `index.html` no navegador
2. Escolha um ataque a cada turno:
   - **Estocada** — 5 de dano (mais preciso)
   - **Corte** — 10 de dano
   - **Destrutivo** — 15 de dano (mais arriscado)
3. Cada ataque rola um dado (1–20) e compara com a defesa do inimigo
4. O Dragão contra-ataca automaticamente após cada turno
5. Vence quem zerar a vida do oponente primeiro

## Mecânicas

| | Cavaleiro | Dragão |
|---|---|---|
| HP | 50 | 75 |
| Defesa | 13 | 10 |
| Dano | 5 / 10 / 15 | 7 |

- O ataque só acerta se o dado rolado for **maior** que a defesa do alvo
- Dados são D20 (1 a 20)

## Tecnologias

- HTML5
- CSS3 (animações, gradientes, variáveis)
- JavaScript (sem frameworks)

## Estrutura

```
├── index.html      # Estrutura da interface
├── style.css       # Visual e animações
├── game.js         # Lógica do jogo
└── images/
    ├── cenario.png
    ├── cavaleiro.png
    └── dragao.png
```
