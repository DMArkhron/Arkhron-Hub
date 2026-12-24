# 🐉 Arkhron — Hub — Foundry VTT

[Português (Brasil)](README.md) · [English](README-EN.md) · [Español](README-ES.md) · [Русский](README-RU.md) · [Deutsch](README-DE.md) · [Français](README-FR.md) · [Italiano](README-IT.md)

Reúna os atalhos dos módulos Arkhron em um grupo de controles na barra da cena.

## ✨ Por que usar?

Encontre as ferramentas da mesa em um único lugar e acompanhe quais módulos integrados têm atualização disponível.

## 🎯 Principais recursos

- 🐉 **Central de atalhos** — Abra as ferramentas integradas pelo ícone do dragão.
- 👥 **Acesso por função** — A barra mostra as ações disponíveis ao mestre ou ao jogador conforme a integração.
- 🔄 **Central de atualizações** — Consulte versões dos módulos integrados, inclusive dos que estiverem desativados no mundo.
- 🎨 **Interface compartilhada** — Os aplicativos integrados usam o estilo de janelas do Hub.

## ⚙️ Compatibilidade

| Requisito | Versão |
| --- | --- |
| Foundry VTT | 13.341 até V14 (faixa declarada no manifesto) |
| Arkhron — Hub | 0.8.6 |

## 📦 Instalação

1. Na tela inicial do Foundry, abra **Módulos Adicionais → Instalar Módulo**.
2. Cole o endereço abaixo no campo **Manifest URL**.
3. Clique em **Instalar** e aguarde o download.
4. Abra o mundo e ative o **Arkhron — Hub** em **Gerenciar Módulos**.

```text
https://raw.githubusercontent.com/DMArkhron/Arkhron-Hub/main/module.json
```

### Instalação manual

1. Baixe o [ZIP da versão 0.8.6](https://github.com/DMArkhron/Arkhron-Hub/releases/download/v0.8.6/arkhron-hub-v0.8.6.zip).
2. Com o Foundry fechado, extraia o conteúdo para `Data/modules/arkhron-hub`.
3. Confira se o manifesto está em `Data/modules/arkhron-hub/module.json`.
4. Abra o Foundry e ative o módulo no mundo.

## 🎮 Primeiros passos

- Ative o Hub e os módulos desejados em **Gerenciar Módulos**.
- Na barra da cena, selecione o dragão e clique no ícone da integração.
- Use o botão de setas circulares para consultar atualizações. Instale-as pela tela inicial do Foundry.

Integrações incluem Map Pins, Party Inspector, QoL Essentials, Survival & Rest e Bastion Manager. Para desenvolver uma integração, consulte `scripts/registry.mjs`, `scripts/updates.mjs` e o [guia de localização](LOCALIZATION.md). Testes: `node --test tests/*.test.mjs`.

## 🔄 Atualizações

Use **Atualizar** em **Módulos Adicionais** na tela inicial do Foundry. Confira a compatibilidade do manifesto e consulte as [releases](https://github.com/DMArkhron/Arkhron-Hub/releases) quando houver notas da versão.

## 🐛 Problemas e sugestões

Abra uma [**Issue**](https://github.com/DMArkhron/Arkhron-Hub/issues) e inclua, quando possível:

- As versões do Foundry, do sistema de jogo e do módulo.
- Os passos para reproduzir o problema.
- Uma captura de tela ou mensagem relevante.
- Os outros módulos ativos no mundo.

## 👤 Créditos

**Desenvolvido por DM Arkhron** como módulo independente para o Foundry VTT.

## Licença

[Licença Arkhron de uso e distribuição gratuita v1.0](LICENSE.md)

Uso em mesas pagas e comissionadas é permitido. A venda de cópias e a cobrança pelo acesso ao módulo ou sistema exigem autorização. Os termos se aplicam aos materiais autorais de DM Arkhron. As licenças de terceiros e os termos das versões já distribuídas continuam aplicáveis.

[Português (Brasil)](LICENSE.md) · [English](LICENSES/Arkhron.en.md) · [Español](LICENSES/Arkhron.es.md) · [Русский](LICENSES/Arkhron.ru.md) · [Deutsch](LICENSES/Arkhron.de.md) · [Français](LICENSES/Arkhron.fr.md) · [Italiano](LICENSES/Arkhron.it.md)
