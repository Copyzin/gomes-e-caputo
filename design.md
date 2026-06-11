# Identidade Visual — Gomes & Caputo Advogados

Direção: **editorial monocromático premium**. Tinta quase-preta sobre papel quente, um único acento bronze dessaturado, serifada de alto contraste alinhada ao logo. Sensação de papelaria jurídica cara: hairlines, muito respiro, zero ornamento gratuito.

## Paleta

| Token | Hex | Uso |
|---|---|---|
| ink | `#1A1A1A` | Headlines, texto forte, pill da sticky bar (papel do "navy" da agência) |
| ink-2 | `#4A4A4A` | Texto body padrão |
| ink-3 | `#767676` | Texto auxiliar, descrições |
| ink-4 | `#A8A29C` | Legendas, ticks do frame, placeholders |
| line | `#E5E1DA` | Hairlines, bordas, divisores do frame |
| line-strong | `#D5CFC6` | Bordas com mais presença (chips, inputs) |
| surface | `#FAF9F6` | Background padrão da página (papel quente) |
| sunken | `#F3F1EB` | Faixas rebaixadas (credenciais, hover de linhas) |
| graphite | `#161616` | Hero, manifesto/quote, CTA final, menu mobile (o "navy" deste cliente) |
| bronze | `#8A6F4D` | Acento único: kickers, números, links de destaque, crédito Almeida |
| bronze-soft | `#B49B77` | Acento sobre fundo escuro (itálico do hero, atribuição da quote) |
| whatsapp | `#25D366` | FAB, CTA primário de WhatsApp (padrão da agência, não sobrescrever) |

Regras: nunca `#000000` puro; máximo de 1 acento (bronze); saturação contida; sem gradientes coloridos, sem glow.

## Tipografia

- **Display:** Cormorant Garamond — pesos 400, 500, 600 + itálico. Serifada de alto contraste, mesma família visual do logotipo. Títulos com `tracking-tight`, itálico reservado para a palavra de ênfase.
- **Body:** Outfit — pesos 300, 400, 500, 600. Sans geométrica limpa para body, navegação, botões e labels.
- **Mono (pontual):** ui-monospace do sistema para ticks `+`, números de seção e micro-labels.
- Carregamento: Google Fonts com `preconnect` + Material Symbols Outlined para ícones.

## Tom

Autoridade serena. Frases curtas, vocabulário concreto, sem juridiquês na copy do site e sem superlativo vazio. O escritório fala como quem já resolveu o problema antes: "análise criteriosa", "comunicação direta", "prevenção antes do litígio". Nunca prometer resultado de processo (vedação ética OAB), nunca citar preços ou valores de honorários no site.

## Logos

- `assets/images/logo-full.png` — monograma + wordmark, **preto sobre fundo branco (não transparente)**. Usar apenas sobre superfícies claras com `mix-blend-mode: multiply` para derrubar o fundo branco.
- Em fundos escuros (header sobre hero, footer, menu mobile): usar o **wordmark tipográfico em HTML** ("Gomes & Caputo / Advogados" em Cormorant Garamond), que replica a tipografia do logo.
- `<!-- TODO -->`: solicitar ao cliente PNG transparente (full + ícone isolado).

## Dados do cliente

- **Nome:** Gomes & Caputo Advogados
- **WhatsApp/Telefone:** (32) 99195-2598 → `https://wa.me/5532991952598`
- **Endereço:** Rua Carlos Peixoto Filho, 123 — Loja 19, Centro, Ubá – MG, CEP 36500-097
- **Áreas:** Empresarial (preventiva), Trabalhista (generalista), Cível (generalista), Previdenciário (generalista)

## Regras culturais e pendências

- Fotos: ainda não entregues — usar **placeholders editoriais próprios** (blocos com hairline, monograma e legenda), nunca banco de imagem aleatório.
- Redes sociais: ainda não confirmadas — ícones com `href="#"` e `<!-- TODO -->`; confirmar Instagram/LinkedIn/Jusbrasil ativos antes do deploy.
- OAB dos sócios, anos de atuação e horário de atendimento: **não confirmados** — não inventar números; marcar com `<!-- TODO -->`.
- Não exibir preço/investimento do site nem dos honorários em nenhum lugar.
- Quote do manifesto é institucional (assinada "Gomes & Caputo Advogados"), não atribuída a um sócio específico até o cliente validar.
