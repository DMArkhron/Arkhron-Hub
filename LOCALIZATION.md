# Padrão de localização Arkhron

Todo módulo futuro integrado ao Arkhron Hub que possua interface deve oferecer os sete idiomas:

| Código | Idioma |
|---|---|
| pt-BR | Português (Brasil) |
| en | English |
| es | Español |
| ru | Русский |
| de | Deutsch |
| fr | Français |
| it | Italiano |

- Preferência individual por cliente e por módulo; português brasileiro como padrão inicial. Não alterar escolhas existentes durante atualizações.
- Localizar títulos, botões, tooltips, configurações, mensagens, categorias, estados e diálogos. Os atalhos e relatórios do Hub seguem o idioma do Hub.
- Não traduzir automaticamente conteúdo criado pelo mestre, nomes próprios, documentos nem configurações do mundo.
- Preservar parâmetros dinâmicos e identificadores internos; nunca usar textos traduzidos como IDs.
- Verificar a cobertura dos sete idiomas e das chaves utilizadas em templates antes de publicar.
- Novas integrações devem incluir tradução dos títulos no Hub e catálogo de atualizações.
