# SASSA QUIZ

Jogo de perguntas sobre futebol, desenvolvido em português.

## Primeira versão
- Futebol mundial, africano, angolano e actualidade.
- Perguntas de escolha múltipla com quatro alternativas.
- Modo individual funcional, cronómetro, pontuação e resultado.
- Interface adaptável a computador e telemóvel.
- Ecrã inicial para salas privadas (interface preparada).

## Executar localmente
Abra o ficheiro `index.html` num navegador moderno. Para desenvolvimento, também pode usar um servidor estático local.

## Próxima etapa: multijogador online
As salas sincronizadas entre dispositivos precisam de um serviço de backend em tempo real, autenticação/identificação de jogadores e gestão de partidas. A interface actual não simula uma sala online funcional. A integração será feita numa etapa própria, com um projecto de backend dedicado ao SASSA QUIZ.

## Estrutura
- `index.html` — estrutura da aplicação.
- `styles.css` — identidade visual e layout responsivo.
- `app.js` — perguntas, cronómetro, pontuação e fluxo do jogo.
