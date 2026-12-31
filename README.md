# Lumière Estética Avançada

Conceito demonstrativo de site para clínica de estética: tratamentos com filtro por categoria, antes/depois interativo, seletor de protocolo e formulário de agendamento.

> **Conceito demonstrativo** — negócio fictício criado para o portfólio de
> [Daniel Kenji](https://instagram.com/devkenji.sites/) (Sites & Tráfego Pago).
> Nenhum agendamento, pedido ou reserva é enviado de verdade.

## Funcionalidades

- Tratamentos com filtro por categoria
- Antes/depois interativo (ilustrativo)
- Seletor de protocolo personalizado
- Formulário de agendamento com validação
- FAQ em acordeão
- Botão de apresentação automática
- Layout mobile-first, responsivo e com animações suaves ao rolar
- Sem dependências de framework: HTML, CSS e JavaScript puros

## Estrutura do projeto

```
.
├── index.html            # página principal (alvo da hospedagem)
├── 404.html              # página de erro
├── robots.txt
├── assets/
│   ├── css/
│   │   └── style.css     # estilos
│   ├── js/
│   │   └── main.js       # interações
│   └── img/
│       └── favicon.svg
└── docs/
    └── deploy.md         # como publicar
```

## Como rodar localmente

Abra o `index.html` no navegador ou sirva a pasta:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Deploy

Publicado no **Cloudflare Pages** a partir deste repositório (`conceito-lumiere-estetica`),
branch `main`, sem build command e output na raiz. Detalhes em
[`docs/deploy.md`](docs/deploy.md). Cada commit na `main` publica uma nova versão.
