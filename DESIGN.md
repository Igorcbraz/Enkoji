# Guia de Design, Direção de Arte & Práticas de Engenharia — Templo Enkoji

> Manual vivo de direção de arte, UX, motion, conteúdo e engenharia consolidado ao longo da modernização e do redesign do **Templo Budista Zen Enkoji** (Itapecerica da Serra, SP).
>
> **Conceito central — Light Zen Emakimono:** o site inteiro deve ser sentido como **uma única obra contínua** (como um pergaminho ilustrado japonês), em tema claro de papel _Washi_, verde musgo do Enkoji e tons terrosos de madeira _Hinoki_ — sem cara corporativa, sem repetições engessadas de cards e sem divisões secas entre seções.

---

## 1. Identidade de Marca (Inviolável)

### Logo & Favicon

- **Preservar o logo original:** nunca redesenhar, reinterpretar ou substituir a forma do logo caligráfico original do Templo Enkoji (`src/assets/images/logo.png`, encapsulado em `src/components/ui/EnkojiLogo.tsx`).
- **Favicon:** deve reproduzir o próprio logo do templo (nunca usar um ícone genérico ou monograma inventado).

### Paleta de Cores (Tema Claro Contemplativo)

Definida em `src/app/globals.css` (`@theme inline`):

| Papel                                       | Tokens                                                                            | Referência                             | Uso                                                                                                                                                                     |
| ------------------------------------------- | --------------------------------------------------------------------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Canvas (Papel Washi)**                    | `--color-washi`, `--color-washi-warm`, `--color-washi-sage`, `--color-washi-deep` | `#F5F2EA` (base OKLCH)                 | Fundo principal sereno que transmite paz, respiro e luz natural.                                                                                                        |
| **Cor Principal (Verde Enkoji)**            | `--color-moss-100` a `--color-moss-950`                                           | `#50643C` (base), `#354427`, `#11170D` | Identidade histórica do templo: CTAs principais, marcações, destaques e blocos escuros pontuais de fechamento. **Nunca deixar o marrom tomar o protagonismo do verde.** |
| **Cor Secundária (Madeira Hinoki / Terra)** | `--color-earth-100` a `--color-earth-800`                                         | `#806C64`, `#F3ECE4`, `#3A2E29`        | Contraponto acolhedor que dialoga com a arquitetura de madeira e a terra da serra (itálicos poéticos, eyebrows, nuances quentes).                                       |
| **Hierarquia de Tinta**                     | `--color-ink`, `--color-ink-soft`, `--color-ink-muted`                            | OKLCH escuro com nuance musgo          | Leitura confortável com contraste WCAG AA/AAA sobre o Washi.                                                                                                            |

- **Regra absoluta — Zero Vermelho:** nunca usar selos quadrados vermelhos (_hanko_), badges vermelhos ou acentos vermelhos. Essa cor não pertence à atmosfera do Enkoji e quebra a serenidade verde/terra do templo.

### Tipografia & Alinhamento

Definidas em `src/lib/fonts.ts` e `src/app/globals.css`:

- **Caligrafia tradicional (`--font-brush` — Kaushan Script):** reservada à assinatura monumental **"Templo Enkoji"** no Hero, preservando o traço oriental tradicional do projeto original. Alinhar cuidadosamente à esquerda para compensar a inclinação da fonte.
- **Display Editorial (`--font-display` — Cormorant Garamond):** títulos expressivos com peso leve/médio e itálicos em verde ou terra para dar cadência poética.
- **Corpo e UI (`--font-sans` — Plus Jakarta Sans):** leitura limpa, micro-labels em caixa alta com `tracking-[0.14em..0.22em]` e diferenciação clara entre tags de contexto, títulos e legendas.
- **Texto justificado (`text-justify`):** adotar em blocos editoriais contemplativos (subtítulo do Hero, Retiros, Localização, Missão/Visão, Linhagem, Zazen/Mizen/Ma) para manter blocos calmos e bem compostos.
- **Japonês com propósito:** usar ideogramas/termos originais acompanhados de legendas claras em português (ex.: _Zazen_, _Mizen_, _Ma_, _Kinhin_) sem cair em clichês caricatos.

---

## 2. Filosofia de Layout & Anti-Padrões

### O que SEMPRE evitar (Anti-Padrões)

1. **Estética institucional/corporativa engessada:** nada de empilhar seções feitas de retângulos idênticos com bordas fortes e sombras pesadas.
2. **Cards para tudo:** conteúdo puramente informativo (horários, avisos, princípios de acolhimento, passo a passo) **não** deve ficar enclausurado em caixas com borda. Caixas repetidas cansam o olhar e escondem o que realmente é clicável.
3. **Misturar visual de informação com botão:** o visitante precisa identificar em meio segundo o que é leitura e o que é ação clicável.
4. **Divisões secas entre seções:**
   - Sem borda inferior rígida na navbar enquanto acoplada no topo.
   - Sem trocas bruscas de cor de fundo entre seções (ex.: Hero → Visitação ou Avaliações → Comunidade).
   - Sem elementos/ilustrações de fundo terminando em corte reto (linha nítida onde acaba o SVG ou a div).
5. **Excesso de "tudo arredondado":** evitar que container externo, painel interno, botões e links sejam todos pílulas/bordas ultra-arredondadas empilhadas — equilibrar curvas orgânicas com geometria arquitetônica limpa.
6. **Excesso de CTAs concorrentes:** evitar despejar 4–5 botões de texto competindo pela mesma atenção numa única seção.
7. **Saltos de layout ao interagir:** abrir uma biografia, expandir "Como chegar" ou abrir o mapa interativo **nunca** deve empurrar ou redimensionar o layout ao redor (usar altura fixa, 3D flip no mesmo eixo ou popover com `position: absolute`).

### O que SEMPRE buscar (Padrões Positivos)

1. **Fluidez contínua (Emakimono):** um único plano de fundo vivo (`src/components/experience/AmbientScrollCanvas.tsx` na landing e ilustrações de pegadas/curvas de nível em `/caminhadas`) percorre toda a página com transparência sutil.
2. **Máscaras suaves nas ilustrações de fundo:** todo elemento decorativo (montanhas _sumi-e_, névoa, bambu, pegadas, curvas de nível) deve desaparecer organicamente usando `[mask-image:radial-gradient(...)]` ou gradientes lineares nas bordas — nunca em recorte duro e nunca comprometendo o contraste do texto principal.
3. **Respiro a céu aberto com fios sutis:** para faixas informativas ou agrupamentos editoriais, preferir composição aberta separada apenas por linhas quase imperceptíveis (`from-transparent via-moss-500/20 to-transparent` ou `divide-moss-500/12`) e ícones delicados que guiam a leitura.
4. **Inovação de ritmo entre seções:** variar grids, escalas, direção de movimento e formas de apresentação ao longo do scroll para que navegar o site seja uma descoberta, não um template repetitivo.
5. **Ações agrupadas com intenção:**
   - `"Como chegar"` funciona como gatilho único que abre **Google Maps** e **Waze** em menu `absolute` (sem alterar a altura do bloco).
   - Escolhas duplas (ex.: _"Escolha sua próxima vivência"_) devem transmitir sensação de par complementar sem molduras pesadas ou bordas feias em volta.
   - No encerramento (`CommunitySection`), mapa + CTA principal verde firme (`Deixe seu depoimento`, mantendo o verde sem trocar de cor no hover) + canais oficiais formam um único bloco arquitetônico coeso em 2 colunas, em vez de 3 sessões desconectadas.

---

## 3. Anatomia das Páginas & Linguagem de Cada Seção

### Landing Principal (`/`)

| Seção                                                                          | Linguagem Visual Aprovada                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Navbar** (`Navbar.tsx`)                                                      | Sem linha seca quando no topo; atalhos priorizados pela necessidade real do visitante (`Visitação`, `Caminhada Zen`, `Retiros`, `Galeria`, `Depoimentos`, `Dúvidas`, `Contribuição`). No mobile: abertura animada, ícones claros, `Contribuição` e `Como chegar` (Waze/Maps).                                                                                                                                                                                                                                              |
| **Hero** (`HeroSection.tsx`)                                                   | Shader WebGL de neblina matinal + Ensō 3D caligráfico interativo + ilustrações suaves no fundo + tags de contexto com ícones na mesma linha no mobile + assinatura _Templo Enkoji_ em `Kaushan Script` + subtítulo justificado + dupla de CTAs alinhada + moldura editorial/artística para a foto com legenda inferior discreta.                                                                                                                                                                                           |
| **Filme / Vitrine de Vídeo** (`HeroVideoShowcase.tsx`)                         | Inspirado em vitrines cinematográficas (referência _GitAscii_), com centralização suave animada ao rolar. **Desktop:** vídeo 16:9 do YouTube em 1080p com `ZenVideoPlayer`. **Mobile:** vídeo vertical 9:16 nativo em MP4 comprimido (`public/videos/enkoji-mobile.mp4`), ocupando altura generosa na tela.                                                                                                                                                                                                                |
| **Visitação** (`VisitSection.tsx`)                                             | Horários de abertura (semana e fim de semana) sempre em destaque + práticas fixas alinhadas no grid abaixo dos painéis da direita + ícones orientando leitura + botão `"Como chegar"` com popover `absolute` para Waze e Google Maps.                                                                                                                                                                                                                                                                                      |
| **Nossa História** (`HistorySection.tsx`)                                      | Linha do tempo cronológica desenhada pelo scroll sobre ilustrações suaves de serra e vegetação; exibe ambas as fotografias também no mobile.                                                                                                                                                                                                                                                                                                                                                                               |
| **Missão, Visão e Valores** (`ValuesSection.tsx`)                              | Seção inteira dedicada: Missão e Visão justificadas acima, culminando em rios horizontais gigantes de palavras (`Amor`, _Espiritualidade_, `Sustentabilidade`...) que deslizam sozinhos, respondem ao scroll e aceitam arraste com mouse/dedo.                                                                                                                                                                                                                                                                             |
| **Retiros & Caminhada** (`RetreatsSection.tsx`)                                | Separação visual cristalina entre informações do retiro e a área de escolha de ação (_"Escolha sua próxima vivência"_ centralizada) apontando para datas/pré-reserva e para a página dedicada `/caminhadas`.                                                                                                                                                                                                                                                                                                               |
| **Guardiões / Monges** (`MonksSection.tsx`)                                    | Cards em altura fixa que viram em **animação 3D fluida** (frente/verso) ao clicar em qualquer ponto do card, abrindo e fechando a biografia completa sem alterar o tamanho do container pai.                                                                                                                                                                                                                                                                                                                               |
| **Budismo Zen & Respiração** (`BuddhismSection.tsx` + `ZazenBreathWidget.tsx`) | Conceitos (_Zazen_, _Mizen_, _Ma_) com termos japoneses + legendas em português justificadas + widget visual/meditativo de respiração com duração finita (não infinito), centralizado horizontalmente sobre sua imagem e mínimo de texto.                                                                                                                                                                                                                                                                                  |
| **Álbum do Templo** (`GallerySection.tsx`)                                     | Sem título pesado de categoria — apenas legenda discreta + bento grid equilibrado sem buracos (última linha com foto grande à esquerda e pequena à direita) + Lightbox.                                                                                                                                                                                                                                                                                                                                                    |
| **Mídia & Agradecimento** (`MediaSection.tsx`)                                 | Espaço dedicado a agradecer terceiros que produzem conteúdo sobre o Enkoji (ex.: documentário do _Portal Meu Retiro_ com créditos claros + link para `@temploenkoji`) + faixa contínua auto-deslizante e arrastável de parceiros/criadores com logos/ícones na mesma linha e margem enxuta até a seção seguinte.                                                                                                                                                                                                           |
| **Vozes da Sangha** (`ReviewsSection.tsx`)                                     | Prova social real (Google `4,7` + TripAdvisor `4,5` visíveis no desktop e mobile; no mobile os dois botões ficam na mesma linha usando apenas o logo da plataforma). **3 linhas horizontais** (também no mobile) que deslizam suavemente sozinhas, acompanham o scroll e aceitam arraste. Cards trazem inicial/avatar, estrelas, depoimento real (equilibrado quando sem foto) e **fotos reais tiradas pelos visitantes** abrindo modal Lightbox com todas as fotos do autor. Sem faixa cinza/branca dura no fim da seção. |
| **Dúvidas Frequentes** (`FaqSection.tsx`)                                      | Acordeão limpo focado em perguntas reais de quem visita o templo pela primeira vez.                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **Comunidade, Mapa & Rodapé** (`CommunitySection.tsx` + `Footer.tsx`)          | Bloco arquitetônico unificado em 2 colunas (mapa interativo com altura fixa e transição animada à esquerda + CTA verde `Deixe seu depoimento` e canais oficiais à direita, sem botões redundantes de Waze/Maps no fim) + links legais `/privacidade` e `/termos`.                                                                                                                                                                                                                                                          |

### Página Dedicada — Caminhada Zen (`/caminhadas`)

- **Hero + Mapa Animado Real (`CaminhadaHeroArtwork.tsx` + `src/data/caminhadaRoute.ts`):**
  - Em vez de foto genérica à direita do Hero, apresenta o **traçado GPS real da caminhada** (183 pontos projetados com correção `cos(meanLat)` para manter proporção real Norte-Sul/Leste-Oeste) + perfil de elevação SRTM sincronizado de ponta a ponta (`919m → 825m → 896m → 828m`).
  - **Execução única (sem loop infinito):** a animação percorre o trajeto em ~`9.5s`, para ao chegar no Templo Enkoji, ilumina o destino em verde vivo (`Chegada ao Templo · 4,6 km`) e troca o controle para `"Rever percurso"`.
- **Faixa de Acolhimento Sem Bordas (`src/app/caminhadas/page.tsx`):**
  - Posicionada entre o Hero e o mapa de checkpoints, em composição aberta (sem cards com borda, apenas fios divisórios suaves): deixa explícito para iniciantes que **todos são bem-vindos**, **não é corrida** (ritmo tranquilo respeitando o tempo de cada um), **para todas as idades** e **gratuita e aberta sem inscrição**.
- **Percurso em Checkpoints (`CaminhadaTrailMap.tsx`):**
  - Mapa vertical desenhado pelo scroll com 4 paradas usando **nomes oficiais das ruas do Google Maps** (`Av. Quinze de Novembro, 22`, `Praça João Pessoa → Praça da Bandeira → R. Manoel Máximino da Rosa`, `Rotatória → Estr. Joaquim Cardoso Filho · Caminho do Turismo`, `R. Siri → R. Izequias Hengles, 485`), dicas em formato de anotação de campo e fotografias documentais limpas (`src/assets/images/caminhada/`).
- **Registros & Encerramento:** galeria de momentos reais de quem caminhou + banner escuro musgo de confirmação da próxima edição.

---

## 4. Motion Design, Interação & Mídia

### Princípios de Movimento

- **Calibragem de entrada no scroll:** animações de reveal (`Reveal`, `SplitTextReveal`, `BlurTextReveal`) devem esperar o visitante realmente chegar à seção (evitar disparar cedo demais fora da área de leitura).
- **Rolagem suave autoral:** links da navbar e o auxílio de centralização do vídeo usam `animateScrollTo` (`src/lib/smoothScroll.ts`) via `requestAnimationFrame` com curva suave — nunca saltos secos.
- **Carrosséis horizontais híbridos (Auto + Scroll + Drag):** faixas contínuas (Valores, Parceiros/Criadores, Vozes da Sangha) combinam:
  1. Deriva automática lenta e constante;
  2. Aceleração sutil vinculada ao scroll vertical;
  3. Arraste horizontal direto com mouse ou toque (`pointer` drag) com inércia/retomada natural.
- **Ciclos com começo e fim quando há narrativa:** meditação guiada (`ZazenBreathWidget`) e percurso da caminhada (`CaminhadaHeroArtwork`) têm conclusão clara e botão de reinício, evitando fadiga visual de loops eternos.

### Player & Estratégia de Vídeo

- **Controles próprios (`ZenVideoPlayer.tsx`):** nunca expor controles crus/genéricos quando o player é parte da experiência; usar controles com a identidade do Enkoji que **se recolhem automaticamente** durante a reprodução para não tampar legendas originais, com seleção de qualidade e padrão na **maior qualidade disponível (`1080p`)**.
- **Formato por dispositivo:**
  - **Desktop (`>= md`):** YouTube widescreen `16:9` via IFrame Player API.
  - **Mobile (`< md`):** vídeo vertical `9:16` servido localmente como MP4 otimizado (`public/videos/enkoji-mobile.mp4`, `540×960`, H.264 + AAC + `-movflags +faststart`, ~`5,3 MB`) com `<video playsInline>` nativo em vez de embeds frágeis do Instagram.

---

## 5. Diretrizes de Mobile & Responsividade

Sempre validar em `390×844` (mobile) e `1440×900` (desktop):

- **Zero overflow horizontal:** `document.documentElement.scrollWidth <= window.innerWidth` em todas as rotas.
- **Pares lado a lado quando funcionam juntos:**
  - Tags do Hero (_Budismo Zen_ + _Itapecerica da Serra_) na mesma linha no mobile.
  - CTAs principais do Hero (_Junte-se a nós_ + _Planejar visita_) na mesma linha, sem `margin-left` sobrando.
  - Botões Google + TripAdvisor na mesma linha no mobile (omitindo texto longo e deixando o logo + nota).
  - Controles compactos (ex.: `Pausar rota` + `Rota no Google Maps`) com `whitespace-nowrap shrink-0` para nunca quebrarem em 2 linhas tortas.
- **Proporções coerentes no mobile:** espaçamentos entre caption e subtítulo proporcionais ao desktop; botões de escolha sem altura exagerada; todas as fotos essenciais (como as 2 fotos de _Nossa História_) e as **3 linhas de depoimentos** preservadas no celular.
- **Alinhamento consistente:** textos de botões centralizados no mobile (ex.: botão de canal/link não pode ficar encostado à esquerda).

---

## 6. Conteúdo, Autenticidade & Sustentabilidade Operacional

- **Mídia autêntica sempre:** usar as fotografias autorais do projeto na galeria, fotos reais dos avaliadores nos cards de depoimento e registros documentais reais na Caminhada Zen — nunca preencher depoimentos de terceiros com fotos da galeria institucional.
- **Dados geográficos e práticos verificados:** conferir endereços, nomes de ruas e horários diretamente contra o Google Maps oficial e a biblioteca oficial do templo (evitar aliases incorretos do OpenStreetMap).
- **Acolhimento sem barreiras:** linguagem clara, humana e convidativa — especialmente para visitantes de primeira viagem que temem "não saber meditar" ou "não aguentar a caminhada".
- **Crédito explícito a criadores:** reconhecer canais, cinegrafistas e veículos que divulgam o Enkoji gratuitamente.
- **Operação realista (sem armadilhas de manutenção):** evitar depender de planilhas/CMS manuais que a equipe do templo não lembrará de atualizar; priorizar horários oficiais estáveis, links diretos (Sympla/agendamento, WhatsApp oficial, Instagram) e fallbacks estáticos confiáveis.
- **Base legal e SEO completos:** páginas `/privacidade` e `/termos` alinhadas à LGPD, JSON-LD estruturado (`src/lib/structuredData.ts`), `sitemap.ts`, `robots.ts`, `manifest.ts` e `opengraph-image.tsx`.

---

## 7. Lições Técnicas & Armadilhas Conhecidas (Engenharia)

Conhecimento prático adquirido depurando bugs reais neste repositório — **consultar antes de mexer em animações, iframes, SVGs ou eventos de ponteiro**:

### 1. Windows `prefers-reduced-motion: reduce`

- Muitas máquinas Windows têm animações do sistema reduzidas por padrão.
- **Regra:** não bloquear animações centrais guiadas pelo scroll nem a rolagem suave explícita de cliques de navegação (`animateScrollTo`) com `prefersReducedMotion`, e não confiar em `window.scrollTo({ behavior: 'smooth' })` (o navegador ignora sob `reduce`). Usar `requestAnimationFrame` em `src/lib/smoothScroll.ts`.

### 2. Bug de Encolhimento de `<iframe>` no Chromium Mobile (`DPR = 2` OOPIF)

- No Chromium mobile (DPR ≥ 2), iframes cross-origin (YouTube, Google Maps, Instagram) **encolhem para 50%×50%** no canto superior esquerdo quando estão dentro de ancestrais com CSS `transform` (ex.: `<Reveal>`, `<m.div>`) ou `backdrop-blur-*`.
- **Regra:**
  - **Nunca** envolver `<iframe>` em `<Reveal>`, `m.div` com transform ou containers com `backdrop-blur-*`.
  - Manter a regra `.zen-video-embed iframe` com `position: absolute; inset: 0; width: 100%; height: 100%;` em `src/app/globals.css`.
  - Para vídeo vertical mobile, preferir `<video>` MP4 local comprimido em vez de embed do Instagram.

### 3. `setPointerCapture` vs. Cliques em Elementos Filhos

- Em faixas arrastáveis (como `ReviewsSection`), chamar `setPointerCapture(e.pointerId)` dentro de `onPointerDown` **engole o evento `click`** de botões e fotos internas (impedindo a abertura de modais/lightboxes).
- **Regra:** só chamar `setPointerCapture` dentro de `onPointerMove` depois que o deslocamento ultrapassar um limiar real de arraste (`Math.abs(dx) > 6`).

### 4. React 19 + ESLint `react-hooks/refs`

- Não ler `.current` de refs durante o render nem construir closures curried que leiam refs durante o render. Manter leituras de ref dentro de `useEffect`, callbacks de eventos ou frames de animação.

### 5. Proporção de SVG (`preserveAspectRatio`) em Containers Largos

- Um `<svg>` com altura fixa (ex.: `h-14`) e `viewBox` mais largo sofre letterbox lateral automático (`xMidYMid meet`), deixando espaços vazios nas pontas de gráficos/sparklines.
- **Regra:** ajustar o `viewBox` às margens reais do desenho e usar `className="h-auto w-full overflow-visible"` para preenchimento fiel de ponta a ponta.

### 6. Tailwind CSS v4 + TypeScript Estrito

- Tokens customizados usados em classes utilitárias (como `bg-moss-950`, `text-earth-800`) precisam estar declarados explicitamente no `@theme inline` de `src/app/globals.css`.
- O projeto usa `noUncheckedIndexedAccess` no `tsconfig.json`: sempre tratar acessos indexados (`arr[i]`) com verificação ou fallback explícito.
- O tipo `RevealVariant` em `src/components/motion/Reveal.tsx` usa `'rise'` como padrão (não existe `'fadeUp'`).

### 7. Pipeline de Qualidade & Verificação Obrigatória

- **Ambiente Windows PowerShell 5.1:** encadear comandos com `;` (não `&&`) e evitar backticks inline dentro de strings `node -e` com aspas duplas.
- **Gate obrigatório antes de concluir qualquer alteração de código:**
  ```powershell
  npx eslint . --fix; npm run format; npm run check
  ```
  (`npm run check` executa Prettier, `next typegen`, `tsc --noEmit`, `eslint .`, `vitest run` e `next build`.)
- **Verificação visual obrigatória:** nunca depender apenas de `npm run build`. Subir o build de produção (`npx next start -p 3100`) e inspecionar visualmente **Desktop (`1440×900`)** e **Mobile (`390×844`)** conferindo layout, animações, mídia, zero erros de console e zero overflow horizontal.

---

## 8. Checklist Rápido para Novas Seções ou Telas

- [ ] Mantém a paleta **Washi + Moss Green + Hinoki Earth**, sem vermelho e preservando o logo original?
- [ ] Evita repetir caixas/bordas pesadas e deixa óbvio o que é **informação** vs. o que é **botão clicável**?
- [ ] Integra-se ao fundo sem divisões secas e com ilustrações mascaradas suavemente?
- [ ] Evita saltos de altura/layout ao abrir detalhes, mapas ou menus?
- [ ] Nenhum `<iframe>` está dentro de `Reveal`, `transform` ou `backdrop-blur`?
- [ ] Carrosséis horizontais aceitam arraste sem bloquear cliques internos?
- [ ] Mobile (`390px`) está sem overflow, com tags/CTAs bem pareados e controles em linha limpa?
- [ ] Passou em `npx eslint . --fix; npm run format; npm run check` e foi conferido visualmente no navegador?
