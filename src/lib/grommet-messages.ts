import type { GrommetProps } from "grommet";

type GrommetMessages = NonNullable<GrommetProps["messages"]>;

export const grommetMessages: GrommetMessages = {
  messages: {
    button: {
      busy: "La acción está en curso",
      success: "Acción completada",
    },
    calendar: {
      previousMove: "Movido a {date}",
      previous: "Ir a {date}",
      nextMove: "Movido a {date}",
      next: "Ir a {date}",
    },
    dateInput: {
      openCalendar: "Pulsa espacio para abrir el calendario",
      enterCalendar: "Calendario abierto, usa las flechas y Enter para elegir una fecha",
      exitCalendar: "Calendario cerrado",
      outOfBounds: "La fecha debe estar entre {start} y {end}",
    },
    dataChart: {
      detailTitle: "Gráfica de datos",
      detailFocus: "Usa las flechas izquierda y derecha para recorrer los datos",
    },
    dataTable: {
      ascending: "ordenado de forma ascendente, activa para ordenar descendente",
      collapse: "Contraer {label}",
      collapseAll: "Contraer todo",
      decrease: "Reducir el ancho de la columna {headerText}",
      descending: "ordenado de forma descendente, activa para ordenar ascendente",
      expand: "Expandir {label}",
      expandAll: "Expandir todo",
      resizerAria: "Redimensionar la columna {headerText}",
      rows: "filas",
      rowsChanged: "Número de filas cambiado",
      rowsSingle: "fila",
      searchBy: "Abrir búsqueda por {property}",
      sortable: "ordenable, activa para ordenar ascendente",
      total: "{total} {rows}",
      totalSingle: "{total} {rows}",
    },
    form: {
      invalid: "no válido",
      required: "obligatorio",
    },
    formField: {
      maxCharacters: {
        remaining: {
          singular: "Queda {number} carácter",
          plural: "Quedan {number} caracteres",
        },
        overLimit: {
          singular: "Hay {number} carácter de más",
          plural: "Hay {number} caracteres de más",
        },
      },
    },
    menu: {
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
    },
    meter: {
      bar: {
        singular: "Medidor de barra con valor {meterValue} de {max}",
        plural: "Medidor de barra con valores {meterValue} de {max}",
      },
      circle: {
        singular: "Medidor circular con valor {meterValue} de {max}",
        plural: "Medidor circular con valores {meterValue} de {max}",
      },
      pie: {
        singular: "Medidor de pastel con valor {meterValue} de {max}",
        plural: "Medidor de pastel con valores {meterValue} de {max}",
      },
      semicircle: {
        singular: "Medidor semicircular con valor {meterValue} de {max}",
        plural: "Medidor semicircular con valores {meterValue} de {max}",
      },
    },
    notification: {
      close: "Descartar notificación",
    },
    pagination: {
      stepLabel: "Elementos por página",
      summary: "Mostrando {start}-{end} de {total}",
      summaryNoItems: "0 elementos",
    },
    select: {
      optionsA11y: "lista de opciones",
      multiple: "múltiple",
      searchA11y: "Buscar opciones",
      selected: "; Seleccionado: {currentSelectedValue}",
    },
    tabs: {
      nextTab: "Siguiente pestaña",
      previousTab: "Pestaña anterior",
      tabContents: "Contenido de la pestaña",
    },
    tag: {
      removeLabel: {
        nameAndValue: "Quitar {name}: {value}",
        valueOnly: "Quitar {value}",
      },
    },
    textInput: {
      clear: "Limpiar",
      enterSelect: "(Pulsa Enter para seleccionar)",
      hidePassword: "Ocultar contraseña",
      showPassword: "Mostrar contraseña",
      suggestionsCount: "sugerencias disponibles",
      suggestionsExist: "Este campo tiene sugerencias; usa las flechas para navegar",
      suggestionIsOpen: "La lista de sugerencias está abierta; usa las flechas para navegar",
    },
    fileInput: {
      alert: {
        maxFile: "Error: {fileName} supera el límite de {maxFile} archivos.",
        maxSize: "Error: {fileName} supera el límite de {maxSize}.",
      },
      browse: "examinar",
      dropPrompt: "Arrastra un archivo aquí o",
      dropPromptMultiple: "Arrastra archivos aquí o",
      files: "archivos",
      maxFile: "Adjunta como máximo {max} archivos.",
      maxSizeSingle: "El archivo es demasiado grande. Elige uno de hasta {maxSize}.",
      maxSizeMultiple: {
        singular: "{fileName} es demasiado grande. Elige archivos de hasta {maxSize}.",
        plural: "{numOfFiles} archivos son demasiado grandes. Elige archivos de hasta {maxSize}.",
      },
      remove: "quitar {fileName}",
      removeAll: "quitar todos",
    },
    rangeSelector: {
      lower: "Límite inferior",
      upper: "Límite superior",
    },
    skipLinks: {
      skipTo: "Saltar a:",
    },
    stepper: {
      completed: "{step}, completado",
      error: "{step}, error",
      progress: "Progreso",
      step: "Paso {step} de {total}. {title}",
      subStep: "Paso {step} de {total}. {parent}: {title}",
    },
  },
};
