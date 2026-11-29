# Versuss — Landing page

Landing page da **Versuss**, empresa de Gestão de Presença Digital. A Versuss pensa, produz e conduz a presença digital de empresas que já entregam qualidade no dia a dia, mas não mostram isso online.

A página tem um único objetivo: levar o visitante a **solicitar um diagnóstico pelo WhatsApp**. Ela usa trabalho real como prova: os vídeos e os comentários do público no case **Autotec Centro Automotivo**.

## Como a página conta a história

| Seção | O que mostra |
| --- | --- |
| Abertura (Hero) | A pergunta central e um trecho em loop dos vídeos da Autotec, em sépia, dentro dos anéis da marca |
| Problema | O cliente avalia a empresa pelo digital antes de comprar |
| Método | Planejamos · Organizamos · Produzimos · Gerenciamos |
| Audiovisual | Benefícios da produção profissional e comentários reais do público, com link para o Instagram da Autotec |
| Case Autotec | Antes e depois, e um carrossel com os 6 vídeos produzidos |
| Mês | Como funciona o calendário mensal e a reunião de acompanhamento |
| Fechamento | Chamada final para o diagnóstico |

Todos os botões, inclusive o botão flutuante, abrem o WhatsApp com uma mensagem pronta. Cada clique é registrado no Vercel Analytics com o local do botão (`whatsapp_click`), para saber qual chamada converte mais.

## Tecnologias

- [Next.js 16](https://nextjs.org) (App Router) com React 19 e TypeScript
- CSS Modules, sem biblioteca de UI
- Fontes: Figtree e Libre Caslon Display (via `next/font`)
- Vercel Analytics; hospedagem na Vercel

## Como rodar

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:3000, atualiza a cada alteração
npm run build    # build de produção
npm start        # serve o último build (rode o build antes)
npm run lint     # ESLint
```

## Estrutura

```
src/
  app/                  rotas do Next: layout (metadados, fontes), página e estilos globais
  components/
    layout/             Header, Footer e botão flutuante do WhatsApp
    sections/           uma pasta por seção da página, com seus componentes e estilos
    ui/                 peças reutilizáveis: botão de chamada (Cta) e ícones
    analytics/          rastreamento dos cliques no WhatsApp
    motion/             animações de entrada ao rolar a página
  config/site.ts        link do WhatsApp, mensagem pronta, âncoras e links externos
  content/              dados da página: vídeos do case, comentários, calendário, método, vídeo da abertura
  hooks/                lógica de comportamento reutilizável (vídeo adiado, carrossel, gesto de arrastar, timecode)
  lib/                  funções utilitárias
public/
  images/  videos/      imagens, vídeos e pôsteres servidos pelo site
  icon.png  apple-icon.png
docs/
  reference/            referências da marca e o layout aprovado pelo cliente
  provenance/           origem de cada imagem usada no site
PRODUCT.md              contexto do produto, público e regras do conteúdo
DESIGN.md               sistema visual: cores, tipografia, componentes e regras
```

**Como o código se organiza:** as seções leem os dados de `content/` e os repassam por props. Os componentes reutilizáveis não buscam dados sozinhos, e a lógica de comportamento fica nos hooks.

## Editando o conteúdo

O texto da página segue o briefing do cliente. Altere legendas e arquivos, não as afirmações.

- **Vídeos do case:** `src/content/case-videos.ts`. Cada vídeo precisa de `public/videos/<slug>.mp4` e de um pôster `<slug>.jpg`.
- **Comentários:** `src/content/comments.ts`. São transcrições literais de comentários reais; não corrija nem invente comentários.
- **WhatsApp e links externos:** `src/config/site.ts`. O link "Ver no Instagram" hoje aponta para o perfil da Autotec; troque pelo link do post quando o cliente enviar.
- **Calendário e vídeo do mês:** `src/content/calendar.ts`. Quando o vídeo do mês chegar, preencha `src`.

Não use métricas, depoimentos, outros clientes ou preços que não existam: a página prova com trabalho real.

## Vídeo da abertura

`public/videos/hero-loop.mp4` (desktop) e `hero-loop-mobile.mp4` (telas de até 860 px) foram montados com ffmpeg a partir de três trechos de `tecnologia-oficina.mp4`. São 24 fps, sem som, em tom sépia e com os anéis da marca já desenhados no vídeo. O enquadramento é o mesmo da foto de capa, para a transição entre os dois ser imperceptível.

O vídeo só carrega depois que a página termina de abrir. Ele não carrega para quem pediu menos movimento no sistema ou está no modo de economia de dados; essas pessoas veem a foto de capa.

## Deploy

O projeto roda na Vercel sem configuração extra. A imagem de compartilhamento (`public/images/og-image.jpg`) usa o domínio de produção da Vercel automaticamente.
