# Grupo Contato — site inspirado na estrutura corporativa da Alianzo

Projeto front-end independente, criado com identidade, textos e componentes próprios para o Grupo Contato. A referência foi usada para orientar hierarquia, ritmo visual e organização das seções, sem copiar marca ou conteúdo proprietário.

## Executar
Abra `index.html` no navegador ou use um servidor local:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`.

## Personalização necessária
- Substituir telefone, e-mail, endereço, CNPJ e CRC.
- Atualizar links do WhatsApp e redes sociais.
- Trocar dados demonstrativos por números comprovados.
- Conectar o formulário a uma API com validação no backend, proteção CSRF, rate limit e política LGPD.
- As imagens de fundo usam URLs externas do Unsplash; para produção, baixe e compacte as imagens em `assets/img`.

## Estrutura
- `index.html`: site institucional
- `assets/css/style.css`: design e responsividade
- `assets/js/theme.js`: tema claro/escuro
- `assets/js/main.js`: menu, digitação, abas, formulário e animações
- `cliente/`: páginas demonstrativas da Área do Cliente


## Carrossel de empresas parceiras

As imagens demonstrativas ficam em `assets/img/parceiros/`. Para usar as logos reais, substitua os arquivos `parceiro-01.svg` até `parceiro-08.svg`, mantendo os nomes, ou altere os caminhos no `index.html`. Prefira SVG ou PNG transparente com proporções semelhantes. Atualize também o atributo `alt` de cada imagem com o nome correto da empresa.

## Botões interativos

Os botões do site seguem o padrão visual de cápsula arredondada da referência enviada:

- preenchimento animado no hover;
- seta circular com deslocamento e rotação suave;
- abas em formato de cápsula;
- controles circulares no carrossel;
- foco visível para navegação por teclado;
- animações reduzidas automaticamente quando `prefers-reduced-motion` estiver ativo.

O estilo está concentrado ao final de `assets/css/style.css`, na seção **BOTÕES INTERATIVOS — PADRÃO CÁPSULA ANIMADA**.
