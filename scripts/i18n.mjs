export const LANGUAGES={"pt-BR":"Português (Brasil)",en:"English",es:"Español",ru:"Русский"};
const rows=[
  [
    "Party Inspector — Grupo",
    "Party Inspector — Party",
    "Party Inspector — Grupo",
    "Party Inspector — Группа"
  ],
  [
    "Party Inspector — Token",
    "Party Inspector — Token",
    "Party Inspector — Token",
    "Party Inspector — Токен"
  ],
  [
    "Party Inspector — Configurar campos",
    "Party Inspector — Configure fields",
    "Party Inspector — Configurar campos",
    "Party Inspector — Настроить поля"
  ],
  [
    "QoL Essentials — Relógios",
    "QoL Essentials — Clocks",
    "QoL Essentials — Relojes",
    "QoL Essentials — Часы"
  ],
  [
    "Verificar atualizações Arkhron",
    "Check Arkhron updates",
    "Buscar actualizaciones de Arkhron",
    "Проверить обновления Arkhron"
  ],
  [
    "Atualização disponível",
    "Update available",
    "Actualización disponible",
    "Доступно обновление"
  ],
  [
    "Atualizado",
    "Up to date",
    "Actualizado",
    "Актуально"
  ],
  [
    "Não instalado",
    "Not installed",
    "No instalado",
    "Не установлено"
  ],
  [
    "Não foi possível verificar",
    "Could not check",
    "No se pudo comprobar",
    "Не удалось проверить"
  ],
  [
    "Manifest não cadastrado",
    "Manifest not registered",
    "Manifiesto no registrado",
    "Манифест не зарегистрирован"
  ],
  [
    "Arkhron Hub — Atualizações",
    "Arkhron Hub — Updates",
    "Arkhron Hub — Actualizaciones",
    "Arkhron Hub — Обновления"
  ],
  [
    "Módulo",
    "Module",
    "Módulo",
    "Модуль"
  ],
  [
    "Instalado",
    "Installed",
    "Instalado",
    "Установлено"
  ],
  [
    "Disponível",
    "Available",
    "Disponible",
    "Доступно"
  ],
  [
    "Status",
    "Status",
    "Estado",
    "Статус"
  ],
  [
    "Fechar",
    "Close",
    "Cerrar",
    "Закрыть"
  ],
  [
    "Há {count} atualização(ões) disponível(is).",
    "Updates available: {count}.",
    "Actualizaciones disponibles: {count}.",
    "Доступно обновлений: {count}."
  ],
  [
    "Retorne à tela de configuração do Foundry, abra Módulos Adicionais e atualize os pacotes indicados. Confira a compatibilidade apresentada pelo instalador nativo.",
    "Return to Foundry setup, open Add-on Modules and update the indicated packages. Check compatibility in the native installer.",
    "Vuelve a la configuración de Foundry, abre Módulos adicionales y actualiza los paquetes indicados. Comprueba la compatibilidad en el instalador nativo.",
    "Вернитесь в настройки Foundry, откройте дополнительные модули и обновите указанные пакеты. Проверьте совместимость в штатном установщике."
  ],
  [
    "A verificação não foi concluída para todos os módulos. Tente novamente mais tarde.",
    "The check could not finish for all modules. Try again later.",
    "No se pudo completar la comprobación de todos los módulos. Inténtalo más tarde.",
    "Не удалось проверить все модули. Повторите попытку позже."
  ],
  [
    "Nenhuma atualização disponível entre os módulos verificados.",
    "No updates available for checked modules.",
    "No hay actualizaciones para los módulos comprobados.",
    "Для проверенных модулей обновлений нет."
  ],
  [
    "Pacotes não instalados permanecem opcionais. A instalação é feita pela tela oficial, fora do mundo ativo.",
    "Uninstalled packages remain optional. Install via official setup, outside the active world.",
    "Los paquetes no instalados siguen siendo opcionales. Instala desde la configuración oficial, fuera del mundo activo.",
    "Неустановленные пакеты остаются необязательными. Установка выполняется через официальные настройки вне активного мира."
  ],
  [
    "Arkhron Hub: módulos vinculados verificados.",
    "Arkhron Hub: linked modules checked.",
    "Arkhron Hub: módulos vinculados comprobados.",
    "Arkhron Hub: связанные модули проверены."
  ],
  [
    "Arkhron Hub: não foi possível verificar as atualizações.",
    "Arkhron Hub: could not check updates.",
    "Arkhron Hub: no se pudieron comprobar las actualizaciones.",
    "Arkhron Hub: не удалось проверить обновления."
  ],
  [
    "API indisponível. Verifique se o módulo está atualizado e recarregue o mundo.",
    "API unavailable. Update the module and reload the world.",
    "API no disponible. Actualiza el módulo y recarga el mundo.",
    "API недоступен. Обновите модуль и перезагрузите мир."
  ],
  [
    "módulo indisponível neste mundo.",
    "module unavailable in this world.",
    "módulo no disponible en este mundo.",
    "модуль недоступен в этом мире."
  ],
  [
    "Não foi possível abrir {title}.",
    "Could not open {title}.",
    "No se pudo abrir {title}.",
    "Не удалось открыть {title}."
  ]
];
const dictionary=new Map(rows.map(r=>[r[0],r]));
export function translate(key,language="pt-BR"){return dictionary.get(key)?.[{"pt-BR":0,en:1,es:2,ru:3}[language]??0]??key;}
export const translationKeys=Object.freeze(rows.map(r=>r[0]));
