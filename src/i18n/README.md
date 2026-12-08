# Idiomas

Idiomas: **pt-BR (padrão)**, pt-PT, en, es, fr. A lista fica em `locales.ts`.

## Como o idioma é escolhido

1. **URL**: `#/en/cases/busca-legislacao`. Um link compartilhado sempre abre no idioma do link.
2. **Escolha no menu**: fica salva no navegador (`localStorage`) e vence qualquer detecção.
3. **País pelo IP**: Brasil → pt-BR; Portugal e países africanos lusófonos → pt-PT; países hispânicos → es; francófonos → fr; o resto → en.
4. **Idioma do navegador**: reserva caso a consulta de IP falhe.
5. **pt-BR**.

O GitHub Pages não roda código no servidor, então o país vem de uma API gratuita chamada pelo navegador (`api.country.is`), com limite de 1,5 s e cache na sessão. A página abre com o idioma do navegador e, se o IP apontar outro, troca uma única vez antes de qualquer interação. Se o visitante já escolheu no menu, o IP nem é consultado.

Por que o IP não vem antes da escolha: quem está num país e lê em outro idioma (um brasileiro em Lisboa, um recrutador francês nos EUA) precisa conseguir corrigir e ter a correção respeitada.

**Privacidade**: a API recebe o IP do visitante e devolve só o país. Nada é guardado além do código do país na sessão. Vale uma linha no rodapé: "O idioma é sugerido pela sua localização aproximada."

## Textos

- **Interface** (menu, botões, rótulos, rodapé): `react-i18next`, com um JSON por idioma em `src/i18n/messages/<codigo>.json`. Chaves em inglês e por área: `nav.cases`, `home.hero.title`, `contact.title`.
- **Cases**: um MDX por idioma na pasta do case: `case.pt-BR.mdx`, `case.en.mdx`... Se faltar a tradução, mostra o pt-BR com um aviso curto no topo ("Este case ainda não está disponível em English").
- **Números e datas**: sempre via `Intl.NumberFormat` e `Intl.DateTimeFormat` com o idioma atual (15,2 em pt; 15.2 em en).
- **pt-PT não é cópia do pt-BR**: adaptar vocabulário e construções (ecrã, utilizador, equipa, "estou a fazer"). Revisar com alguém de Portugal antes de publicar.
- Ao trocar de idioma: atualizar `<html lang>`, o `<title>` e a meta description.

## Menu de idioma

- No cabeçalho, à direita da navegação: botão com o código atual (`PT-BR ▾`) e lista com o nome de cada idioma escrito nele mesmo (Português (Brasil), English, Français...).
- Cada item tem `lang` próprio (`<span lang="fr">Français</span>`) para o leitor de tela pronunciar certo.
- Teclado: abre com Enter/Espaço, setas navegam, Esc fecha e devolve o foco ao botão.
- Ao escolher: salva no `localStorage`, troca o prefixo da URL e mantém o visitante na mesma página e posição.
- No celular, o menu vira uma linha com os cinco códigos lado a lado dentro do menu principal.

## Limitação conhecida

Com `HashRouter`, buscadores tratam tudo como uma página só, então não dá para ter `hreflang` por idioma. Para um portfólio, que chega mais por link do que por busca, não faz diferença. Se um dia importar, trocar para rotas reais com um `404.html` que redireciona.
