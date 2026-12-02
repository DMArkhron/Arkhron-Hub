# Arkhron — Hub v0.1.0

Central de atalhos para Foundry VTT V14. Adiciona um grupo nativo de controles à barra de ferramentas da cena, identificado por um dragão.

## Integrações iniciais

| Módulo | Ação | Disponibilidade |
|---|---|---|
| Arkhron — Map Pins | Abre o Atlas | Mestre e jogadores, quando ativo |
| Arkhron — Party Inspector | Abre o painel do grupo | Mestre, D&D5e, quando ativo |

Instale pelo manifest:

```
https://raw.githubusercontent.com/DMArkhron/Arkhron-Hub/main/module.json
```

Ou baixe o [ZIP v0.1.0](https://raw.githubusercontent.com/DMArkhron/Arkhron-Hub/main/dist/arkhron-hub-v0.1.0.zip) e extraia a pasta `arkhron-hub` em `Data/modules`. Habilite o Hub e os módulos desejados e recarregue o mundo. Clique no dragão na barra lateral esquerda e escolha o ícone do módulo.

O Hub não instala nem ativa outros módulos. Não altera seus dados, permissões, configurações, atalhos ou ferramentas originais. Módulos desativados não aparecem. O Hub utiliza as APIs públicas `openAtlas` e `openBoard` das integrações.

## Vincular futuramente

A lista de integrações fica em `scripts/registry.mjs`. Somente módulos explicitamente cadastrados aparecem. Para cada integração, defina ID, título, ícone, método público e restrições de acesso; atualize os testes.

## Testes

```sh
node --test tests/registry.test.mjs
```

A interface requer validação dentro do Foundry V14.
