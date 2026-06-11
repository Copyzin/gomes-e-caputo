# Regras críticas — leitura obrigatória no início de cada sessão

## Idioma

Toda resposta para o usuário é em **português do Brasil**, mesmo quando o prompt vier em inglês. Sem exceção, sem brevidade, sem "vou só confirmar rápido em inglês". Comentários e nomes técnicos em código podem permanecer em inglês quando já forem padrão no projeto.

## Stack

HTML5 estático + Tailwind CDN com config inline + Vanilla JS + GSAP 3 / ScrollTrigger via CDN. Sem `package.json`, sem build, sem framework. Mudanças em CSS/JS exigem bump de `?v=N` no link do `index.html` (cache do browser segura sem isso).

## WhatsApp é o canal primário

Toda landing tem CTA WhatsApp no hero, no footer, FAB verde `#25D366` no mobile, e sticky bar branca no rodapé do mobile com pill navy. Link formato `https://wa.me/55<DDD><número>`, sem hífen, sem espaço.

## Crédito Almeida Escala Digital — OBRIGATÓRIO no rodapé

Logo abaixo do copyright do cliente, sempre:
```
Site desenvolvido por Almeida Escala Digital. Todos os direitos reservados.
```
Link: `https://almeidaescaladigital.com/` (target="_blank" rel="noopener"), cor de acento secundária do projeto.

## Padrões reutilizáveis (nunca reimplementar do zero)

- **Header:** scroll-linked exit nos últimos 220px da hero + reveal só após scroll-up cumulativo ≥ 60px
- **Mobile menu:** splash com `clip-path: circle()` saindo do canto do hambúrguer
- **Mobile sticky bar + FAB:** WhatsApp FAB verde `bottom-40` acima da sticky bar branca; ambos somem quando o menu abre; FAB **nunca** com `gsap yoyo:true` em transform (captura o `translateY(120%)` inicial e segura inline)
- **Animações de entrada:** via `[data-anim="..."]` com estado inicial em CSS + GSAP ScrollTrigger `start: 'top 85%'`; fallback `.reveal-immediate` quando `prefers-reduced-motion`
- **Text Trace:** cascata caractere-por-caractere em parágrafos editoriais; default solid, opt-in outline via `data-trace-end="outline"`; palavras agrupadas em `.trace-word` com `white-space: nowrap` (sem isso, browser quebra no meio de "história")
- **Galeria mobile:** carrossel snap-center com loop infinito via clones nas pontas + dots indicadores; nada de scrollbar nativa

## Gotchas que custam horas se ignorados

1. **Comentários CSS com acento ou backtick quebram parsing** quando servido sem `charset=utf-8`. Mantenha comentários ASCII puro, uma linha.
2. **Regra global `[data-anim] { opacity: 0 }`** força invisibilidade a todo `data-anim`; ao criar novo valor, adicione override `[data-anim="seu-valor"] { opacity: 1 }`.
3. **GSAP initial transforms** (`translateX(±40px)`) em `[data-anim]` causam overflow horizontal mobile → `html, body { overflow-x: clip }`.
4. **`currentColor` se auto-referencia** quando o estado final é `color: transparent`. Capture cor via `getComputedStyle` antes de modificar o DOM e armazene em CSS variable.
5. **`IntersectionObserver` com `ratio >= 0.5` tem zona morta** entre 0 e 0.5. Use `isIntersecting` direto.

## Referência completa

Para detalhes de implementação, snippets prontos, justificativas e templates, consulte:

- `landing-patterns.md` — padrões da agência (este arquivo + referência detalhada). Leia INTEGRALMENTE no início de qualquer trabalho de implementação substancial.
- `design.md` — identidade visual deste cliente específico (paleta, tipografia, tom, logos, regras culturais).
- `README.md` — descritivo do projeto, contatos, deploy.

## No início de cada sessão de trabalho substancial

Antes de implementar ou propor mudanças significativas, leia `landing-patterns.md` e `design.md` integralmente. Confirme que entendeu as regras críticas listadas acima resumindo 3-5 delas em português em sua primeira resposta substancial.
