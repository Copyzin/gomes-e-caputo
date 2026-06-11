# Gomes & Caputo Advogados — Landing Page

Landing page de captação de leads via WhatsApp para o escritório **Gomes & Caputo Advogados** (Ubá – MG).  
Projeto da **[Almeida Escala Digital](https://almeidaescaladigital.com/)**.

---

## Índice

1. [Sobre o projeto](#sobre-o-projeto)
2. [Stack técnica](#stack-técnica)
3. [Estrutura de arquivos](#estrutura-de-arquivos)
4. [Rodando localmente](#rodando-localmente)
5. [Deploy na Hostinger](#deploy-na-hostinger)
6. [Integração com Google Ad Manager](#integração-com-google-ad-manager)
7. [Cache busting](#cache-busting)
8. [Pendências com o cliente](#pendências-com-o-cliente)

---

## Sobre o projeto

| Campo | Valor |
|---|---|
| **Cliente** | Gomes & Caputo Advogados |
| **WhatsApp** | (32) 99195-2598 |
| **Link WA** | `https://wa.me/5532991952598` |
| **Endereço** | Rua Carlos Peixoto Filho, 123 — Loja 19, Centro, Ubá – MG, CEP 36500-097 |
| **Áreas** | Empresarial (preventiva) · Trabalhista · Cível · Previdenciário |

---

## Stack técnica

- **HTML5 estático** — sem framework, sem build
- **Tailwind CSS via CDN** com configuração de tema inline no `<head>`
- **Vanilla JS** — sem dependências além do GSAP
- **GSAP 3 + ScrollTrigger** via CDN (cdnjs.cloudflare.com)
- **Google Fonts** — Cormorant Garamond + Outfit
- **Sem** `package.json`, `node_modules`, bundler ou processo de build

---

## Estrutura de arquivos

```
gomes-e-caputo/
├── index.html                 # Landing page completa
├── 404.html                   # Página de erro personalizada (standalone)
├── assets/
│   ├── css/
│   │   └── styles.css         # Extensões ao Tailwind (frame editorial, animações, FAB, etc.)
│   ├── js/
│   │   └── main.js            # Header scroll, menu splash, GSAP, Text Trace, FAQ, FAB, chat WA
│   └── images/
│       ├── logo-full.png      # Logo completa (ícone + tipografia)
│       └── logo-icon.png      # Apenas o ícone (usado na hero)
├── design.md                  # Identidade visual do cliente (paleta, tipografia, tom)
├── landing-patterns.md        # Padrões canônicos da agência
├── CLAUDE.md                  # Regras de sessão Claude Code
├── .gitignore
└── README.md                  # Este arquivo
```

---

## Rodando localmente

### Pré-requisitos

Apenas **Python 3** instalado (padrão em macOS/Linux; no Windows, baixe em [python.org](https://python.org)).

### Passo a passo

**1. Clone o repositório**

```bash
git clone https://github.com/Copyzin/gomes-e-caputo.git
cd gomes-e-caputo
```

**2. Suba o servidor HTTP local**

```bash
python -m http.server 9123
```

> No Windows, se `python` não funcionar, tente `python3` ou `py`.

**3. Abra no navegador**

| URL | O que é |
|---|---|
| `http://localhost:9123/` | Landing page principal |
| `http://localhost:9123/index.html` | Mesmo que acima |
| `http://localhost:9123/404.html` | Página de erro |

**4. Teste em múltiplos breakpoints**

Use o DevTools do Chrome (F12 → ícone de dispositivo) e teste nas seguintes larguras:

| Categoria | Larguras |
|---|---|
| Mobile estreito | 320px, 360px |
| Mobile padrão | 390px (iPhone 14), 414px |
| Tablet | 480px, 768px |
| Desktop | 1280px, 1440px |

**Checklist de validação local**

- [ ] Hero carrega sem flash de conteúdo
- [ ] Menu mobile (splash) abre e fecha corretamente
- [ ] FAB WhatsApp verde aparece ao rolar (mobile); some quando menu abre
- [ ] Sticky bar branca (mobile) aparece ao rolar
- [ ] Animações de entrada (ScrollTrigger) disparam corretamente
- [ ] Text Trace roda na seção "O Escritório" e na quote do manifesto
- [ ] Mapa do Google em grayscale, colore no hover
- [ ] Frame editorial (linhas verticais + "+" nos cruzamentos) visível apenas em ≥768px
- [ ] Página 404 exibe animação de entrada sem erros de console

---

## Deploy na Hostinger

Este site é **100% estático** — sem servidor, sem banco de dados, sem PHP. O deploy consiste em enviar os arquivos para o servidor via FTP ou pelo painel da Hostinger.

### Opção 1 — Gerenciador de Arquivos (sem instalar nada)

1. Acesse o **hPanel** em [hpanel.hostinger.com](https://hpanel.hostinger.com)
2. Vá em **Hospedagem** → selecione o plano do domínio do cliente
3. Clique em **Gerenciador de Arquivos**
4. Navegue até a pasta `public_html/`
5. **Apague** todo o conteúdo existente (se for uma instalação nova)
6. Clique em **Enviar** → selecione todos os arquivos e pastas do projeto:
   - `index.html`
   - `404.html`
   - pasta `assets/` (inteira, com subpastas `css/`, `js/`, `images/`)
7. Aguarde o upload terminar
8. Acesse o domínio no navegador para confirmar

> **Atenção:** A estrutura dentro de `public_html/` deve ser:
> ```
> public_html/
> ├── index.html
> ├── 404.html
> └── assets/
>     ├── css/styles.css
>     ├── js/main.js
>     └── images/...
> ```
> Não crie subpasta extra (tipo `public_html/gomes-e-caputo/`) — o `index.html` deve ficar diretamente em `public_html/`.

### Opção 2 — FTP com FileZilla (recomendado para edições frequentes)

**Instale o FileZilla Client:** [filezilla-project.org](https://filezilla-project.org/download.php)

**Credenciais FTP** (encontradas no hPanel → Hospedagem → FTP):

| Campo | Onde encontrar |
|---|---|
| Host | hPanel → FTP → Nome do servidor |
| Usuário | hPanel → FTP → Usuário FTP |
| Senha | A senha que você definiu ao criar a conta FTP |
| Porta | 21 |

**Passo a passo no FileZilla:**

1. Abra o FileZilla → **Arquivo → Gerenciador de Sites → Novo Site**
2. Preencha Host, Usuário, Senha, Porta 21, Protocolo FTP
3. Clique em **Conectar**
4. No painel **direito** (servidor), navegue até `/public_html/`
5. No painel **esquerdo** (local), navegue até a pasta do projeto
6. Selecione `index.html`, `404.html` e a pasta `assets/` → arraste para o painel direito
7. Aguarde o upload

### Opção 3 — Git + SSH (para times com acesso shell)

A Hostinger Premium e Business permitem acesso SSH. Se disponível:

```bash
# Na sua máquina local
rsync -avz --exclude='.git' --exclude='*.md' --exclude='.gitignore' \
  ./ usuario@seudominio.com:~/public_html/
```

Substitua `usuario@seudominio.com` pelas credenciais SSH do hPanel.

### Configuração de página 404 na Hostinger

O `404.html` já está na raiz. Para o servidor da Hostinger servir essa página automaticamente em rotas inexistentes, crie (ou edite) o arquivo `.htaccess` em `public_html/`:

```apache
ErrorDocument 404 /404.html
```

Se o `.htaccess` já existir no servidor, apenas adicione essa linha ao final do arquivo existente, sem apagar o conteúdo anterior.

### Checklist pós-deploy

- [ ] Acesse o domínio e confirme que a landing carrega
- [ ] Teste uma URL inexistente (ex: `seudominio.com/pagina-que-nao-existe`) — deve aparecer o 404 customizado
- [ ] Confirme que o HTTPS está ativo (cadeado verde na barra do navegador)
- [ ] Teste todos os links do WhatsApp (CTA hero, FAB, sticky bar, CTA final)
- [ ] Teste o mapa de localização
- [ ] Verifique no DevTools (aba Network) que `styles.css?v=9` e `main.js?v=1` estão sendo carregados (não versões cacheadas antigas)

---

## Integração com Google Ad Manager

O Google Ad Manager (GAM) usa o **Google Publisher Tags (GPT)** para exibir anúncios. A integração envolve três etapas: carregar o script GPT, definir os slots de anúncio e marcar os locais de exibição no HTML.

### Passo 1 — Carregar o script GPT no `<head>`

Abra `index.html`. Localize o bloco de `<head>` (antes da tag `</head>`, linha ~80). Adicione o seguinte **imediatamente após a tag `<head>`**, antes de qualquer outra coisa:

```html
<!-- Google Ad Manager: GPT -->
<script async src="https://securepubads.g.doubleclick.net/tag/js/gpt.js"></script>
<script>
  window.googletag = window.googletag || {cmd: []};
</script>
```

> Coloque isso como o **primeiro script** no `<head>`, antes dos scripts do Tailwind e do GSAP.

### Passo 2 — Definir os slots de anúncio

Ainda no `<head>`, **logo após o bloco acima**, adicione a configuração dos slots. Substitua `/XXXXXXX/nome-do-bloco` pelo ID de rede e nome do bloco de anúncios fornecidos pelo GAM:

```html
<script>
  googletag.cmd.push(function() {
    // Exemplo: banner horizontal no topo (728x90 desktop / 320x50 mobile)
    googletag.defineSlot(
      '/XXXXXXX/gomes-caputo-topo',
      [[728, 90], [320, 50]],
      'div-gpt-ad-topo'
    ).addService(googletag.pubads());

    // Exemplo: retângulo no meio da página (300x250)
    googletag.defineSlot(
      '/XXXXXXX/gomes-caputo-meio',
      [300, 250],
      'div-gpt-ad-meio'
    ).addService(googletag.pubads());

    googletag.pubads().enableSingleRequest();
    googletag.pubads().collapseEmptyDivs();
    googletag.enableServices();
  });
</script>
```

### Passo 3 — Posicionar os containers de anúncio no HTML

Nos locais do `index.html` onde os anúncios devem aparecer, insira a div correspondente ao slot definido acima. Os locais mais indicados para este layout são:

#### 3a. Banner acima do frame editorial (entre a hero e a primeira seção)

Localize no `index.html` o comentário `<!-- ============ FRAME EDITORIAL ============ -->` (ou a div com classe `frame`). Insira **imediatamente antes** dela:

```html
<!-- GAM: Banner topo (728x90 desktop / 320x50 mobile) -->
<div class="flex justify-center py-4 bg-surface">
  <div id="div-gpt-ad-topo">
    <script>
      googletag.cmd.push(function() {
        googletag.display('div-gpt-ad-topo');
      });
    </script>
  </div>
</div>
```

#### 3b. Retângulo entre seções do frame (ex: entre "Como Atuamos" e "Nosso Manifesto")

Localize o fechamento da seção `#metodo` (`</section>`) e o início da seção `#manifesto`. Insira entre as duas:

```html
<!-- GAM: Retângulo meio (300x250) -->
<div class="flex justify-center py-6">
  <div id="div-gpt-ad-meio">
    <script>
      googletag.cmd.push(function() {
        googletag.display('div-gpt-ad-meio');
      });
    </script>
  </div>
</div>
```

> **Atenção ao frame editorial:** Os anúncios inseridos DENTRO da div `.frame` herdarão o padding lateral do frame. Se o anúncio precisar ser full-width, posicione-o fora do `.frame` ou aplique a classe `full-bleed-bg` na div container.

### Resumo dos pontos de inserção

| Slot | Arquivo | Onde inserir |
|---|---|---|
| Script GPT | `index.html` | Primeira linha do `<head>` |
| `defineSlot` config | `index.html` | Segundo bloco no `<head>`, após o script GPT |
| Banner topo | `index.html` | Imediatamente antes de `<div class="frame">` |
| Retângulo meio | `index.html` | Entre `</section>` do `#metodo` e `<section id="manifesto">` |

### Boas práticas para este layout

- Use `collapseEmptyDivs()` (já incluído acima) para que o layout não quebre quando nenhum anúncio for servido
- Em mobile, prefira slots `[320, 50]` ou `[300, 250]` — o layout já é responsivo
- Não insira slots dentro das seções com `bg-graphite` (manifesto e contato): o contraste com anúncios brancos ficará ruim
- Teste com o **[Google Publisher Console](https://developers.google.com/publisher-tag/guides/publisher-console)**: acesse o site com `?google_console=1` na URL

---

## Cache busting

Este projeto não tem bundler. Para forçar o navegador a usar a versão mais recente dos arquivos após uma edição, incremente manualmente o número de versão nos links do `index.html`:

```html
<!-- Antes (linha ~55 do index.html) -->
<link rel="stylesheet" href="assets/css/styles.css?v=9">
<script src="assets/js/main.js?v=1" defer></script>

<!-- Depois de qualquer edição em styles.css, mude para v=10 -->
<link rel="stylesheet" href="assets/css/styles.css?v=10">

<!-- Depois de qualquer edição em main.js, mude para v=2 -->
<script src="assets/js/main.js?v=2" defer></script>
```

> **Regra:** edite o arquivo → bumpe o `?v=N` → faça upload do `index.html` junto com o arquivo editado.

---

## Pendências com o cliente

- [ ] Fotos profissionais dos sócios e do escritório (substituir placeholders `.ph`)
- [ ] Número OAB e anos de atuação de cada sócio
- [ ] Horário de atendimento exato (seção Localização)
- [ ] Redes sociais ativas (Instagram / LinkedIn / Jusbrasil) — ícones com `href="#"`
- [ ] Logo em PNG com fundo transparente (ícone + versão completa)
- [ ] Imagem OG 1200×630 para compartilhamento em redes sociais

---

*Site desenvolvido por [Almeida Escala Digital](https://almeidaescaladigital.com/). Todos os direitos reservados.*
