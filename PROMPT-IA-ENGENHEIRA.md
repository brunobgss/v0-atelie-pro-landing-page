# Prompt para a IA engenheira — páginas de SEO do Ateliê Pro

Cole o bloco abaixo pra IA engenheira. Os arquivos deste pacote vão junto.

```
OBJETIVO
Publicar no site de apresentação (www.ateliepro.online, NÃO no app) dois grupos de páginas de SEO:
A) 6 páginas por nicho, com o mesmo visual da home, mudando só textos/título/endereço.
B) 3 páginas de ferramentas grátis, que já vêm prontas em HTML.
Escopo: só o site de apresentação. Não mexer no app (app.ateliepro.online), Supabase, autenticação ou cobrança.

ARQUIVOS DO PACOTE
- PAGINAS-POR-NICHO.md → textos das 6 páginas (A), rodapé e modelo de JSON-LD
- calculadora-preco-costura/index.html
- tabela-precos-ajustes-roupa/index.html
- modelo-ficha-tecnica-costura/index.html
- modelo-ficha-tecnica-costura.pdf

PARTE A — 6 PÁGINAS POR NICHO
1. Descubra o framework do site (Next.js, Vite etc.) e como a home é montada.
2. Crie as rotas abaixo reaproveitando os componentes/seções da home (hero, cards, vídeo, depoimentos, planos, FAQ, CTA). Troque SÓ os textos pelos do PAGINAS-POR-NICHO.md:
   /sistema-para-atelie-de-costura
   /app-para-costureira
   /sistema-para-estamparia
   /sistema-para-bordado
   /sistema-para-confeccao-de-uniformes
   /ordem-de-servico-costureira
3. Em cada página: <title>, meta description e H1 exatamente como no .md; um único H1; canonical https://www.ateliepro.online/<slug>; JSON-LD FAQPage com as perguntas da página.
4. Botões de teste → https://app.ateliepro.online/cadastro?source=<slug> (padrão ?source= que o site já usa).
5. O conteúdo PRECISA estar no HTML do servidor (SSG/SSR ou pré-renderização). Conferir com "Exibir código-fonte" (Ctrl+U): o texto do H1 tem que aparecer lá.

PARTE B — 3 FERRAMENTAS GRÁTIS (HTML PRONTO)
1. Publique os 3 index.html SEM reescrever o conteúdo, nestes endereços:
   /calculadora-preco-costura
   /tabela-precos-ajustes-roupa
   /modelo-ficha-tecnica-costura
   Opções: (a) colocar em public/<slug>/index.html e criar rewrite de /<slug> para /<slug>/index.html; ou (b) criar a rota servindo esse HTML. Escolha o que for mais simples no framework.
2. Coloque o PDF em /modelo-ficha-tecnica-costura.pdf (public/).
3. Pode trocar só: links do header/rodapé se a home usar outros endereços, e o favicon se o caminho for outro. Não alterar textos, cálculos, CSS ou JSON-LD.
4. As páginas são autocontidas (CSS e JS dentro do arquivo, fonte Poppins via Google Fonts, logo em https://www.ateliepro.online/logo-atelie-pro.png).

PARA TODAS AS 9 PÁGINAS
- Adicionar no sitemap.xml.
- Rodapé da home e das páginas: colunas "Soluções" e "Ferramentas grátis" (lista no final do PAGINAS-POR-NICHO.md).
- robots.txt não pode bloquear essas rotas.
- Testar em 1440px e 390px: sem rolagem horizontal, botões funcionando.

GUARDRAILS
- Branch nova. Não commitar .env. Não apagar arquivos existentes.
- Rodar lint e build antes de dizer que terminou.
- Entregar lista das 9 URLs publicadas + prints em desktop e celular.

DEPOIS DE PUBLICAR (Bruno)
- Google Search Console: enviar o sitemap e pedir indexação das 9 URLs.
```

## Checklist rápido antes de publicar
- [ ] Preço "Básico R$ 39" citado no .md continua certo.
- [ ] Os links do rodapé das ferramentas apontam pras páginas de nicho. Se elas ainda não existirem, publicar as duas partes juntas (senão o Google encontra links quebrados).
- [ ] Abrir cada ferramenta no celular e testar: calcular, montar tabela, imprimir ficha.
