# Arkhron — Hub v0.8.5

Added Bastion Manager integration for D&D5e, available to GMs and players when the module is active.

English is the default interface language for new users. Existing language preferences are preserved.

QoL Essentials and Party Inspector use a third toolbar column anchored to their Hub icons. Tools are filtered by role; GM-only pings and the speaking queue remain separate from shared tools. All integrated Arkhron applications inherit shared window styling.

Central de atalhos para Foundry VTT V14. Adiciona um grupo nativo de controles à barra de ferramentas da cena, identificado por um dragão.

## Integrações iniciais

| Módulo | Ação | Disponibilidade |
|---|---|---|
| Arkhron — Map Pins | Abre o Atlas | Mestre e jogadores, quando ativo |
| Arkhron [D&D5e] — Party Inspector | Um único botão abre um menu: Grupo, resumo de token e configuração de campos | Mestre, D&D5e, quando ativo |
| Arkhron — QoL Essentials | Relógios da sessão | Mestre e jogadores, quando ativo |
| Arkhron [D&D5e] — Survival & Rest | Painel de sobrevivência e descanso | Mestre e jogadores, D&D5e, quando ativo |

Instale pelo manifest:

```
https://raw.githubusercontent.com/DMArkhron/Arkhron-Hub/main/module.json
```

Ou baixe o [ZIP v0.8.5](https://raw.githubusercontent.com/DMArkhron/Arkhron-Hub/main/dist/arkhron-hub-v0.8.5.zip) e extraia a pasta `arkhron-hub` em `Data/modules`. Habilite o Hub e os módulos desejados e recarregue o mundo. Clique no dragão na barra lateral esquerda e escolha o ícone do módulo.

O Hub não instala nem ativa outros módulos. Os módulos integrados exigem o Hub como dependência obrigatória e não criam botões em outras abas de ferramentas. Atualize Map Pins para 0.3.1 e Party Inspector para 0.4.1 ou superior para eliminar os atalhos antigos. Módulos desativados não aparecem e as permissões são preservadas.

## Vincular futuramente

A lista de integrações fica em `scripts/registry.mjs`. Somente módulos explicitamente cadastrados aparecem. Todo novo módulo Arkhron autorizado deve declarar `arkhron-hub` em `relationships.requires` com seu manifest e versão mínima, expor API pública para cada ação e registrar todos os seus botões de ferramentas exclusivamente no Hub. Não adicione botões independentes via `getSceneControlButtons` nos módulos integrados. Para cada ação, defina ID, nome exclusivo, título, ícone, método público e restrições de acesso; atualize os testes. Toda integração que possua interface deve seguir o [padrão obrigatório de sete idiomas](LOCALIZATION.md).

## Central de atualizações

Na primeira entrada do mestre após atualizar o Hub, o módulo compara as versões instaladas dos módulos integrados com seus manifests oficiais, mesmo quando desativados no mundo. O botão de setas circulares na aba Hub repete a consulta. Pacotes ausentes permanecem opcionais; falhas e atualizações pendentes são sinalizadas novamente na próxima entrada.

O procedimento não instala ou sobrescreve arquivos durante um mundo ativo. Para aplicar as versões indicadas, volte à tela de configuração do Foundry, em Módulos Adicionais, e utilize a atualização nativa. Novas integrações devem também ser cadastradas no catálogo `scripts/updates.mjs`.

## Testes

```sh
node --test tests/*.test.mjs
```

A interface requer validação dentro do Foundry V14.

## Idioma / Language

Em Configurações do jogo → Configurar módulos, escolha o idioma individual deste módulo: Português (Brasil), English, Español, Русский, Deutsch, Français ou Italiano. Recarregue o mundo quando solicitado. Nomes e conteúdo criados pelo mestre são preservados.
