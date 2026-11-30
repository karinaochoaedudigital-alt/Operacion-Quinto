import {
  BadgeInfo,
  DigitalScenario,
  JustificationOption,
  MissionId,
  NewsSource,
  SequenceStep,
  SimulatedFile
} from '../types/game';

export const MISSION_META: Record<
  MissionId,
  {
    code: string;
    shortTitle: string;
    fullTitle: string;
    narrative: string;
    objective: string;
  }
> = {
  1: {
    code: '01',
    shortTitle: 'Archivo perdido',
    fullTitle: 'MISIÓN 01 — ARCHIVO PERDIDO',
    narrative:
      'Se detectó un archivo extraviado en el sistema. Hay muchos archivos mezclados, pero solo uno contiene la información que necesitamos. El sistema no acepta improvisaciones.',
    objective:
      'Explorá las carpetas, revisá la vista previa de cada archivo y elegí el documento que contiene el informe completo y se puede abrir como documento de texto editable.'
  },
  2: {
    code: '02',
    shortTitle: 'Código secreto',
    fullTitle: 'MISIÓN 02 — CÓDIGO SECRETO',
    narrative:
      'El sistema detectó una secuencia extraña. Un agente dejó un código visual para desbloquear la siguiente compuerta. Solo quienes descubran la lógica podrán continuar.',
    objective:
      'Analizá los cuatro módulos activos de la secuencia (cantidad, color y dirección) y construí el quinto módulo para abrir la compuerta.'
  },
  3: {
    code: '03',
    shortTitle: 'Detectives',
    fullTitle: 'MISIÓN 03 — DETECTIVES DE LA INFORMACIÓN',
    narrative:
      '¡Alerta! Encontramos información sospechosa en la red. Dos sitios aseguran publicar la misma noticia científica, pero uno presenta datos dudosos. Hay que investigar antes de compartir.',
    objective:
      'Compará ambas publicaciones, elegí cuál es la fuente más confiable y seleccioná el argumento que justifica tu decisión.'
  },
  4: {
    code: '04',
    shortTitle: 'Alerta digital',
    fullTitle: 'MISIÓN 04 — ALERTA DIGITAL',
    narrative:
      'El sistema interceptó cuatro mensajes y situaciones cotidianas. Algunos requieren precaución inmediata para proteger a los agentes y a la red escolar.',
    objective:
      'Analizá las 4 situaciones una por una y tomá la decisión digital más segura y responsable en cada caso.'
  },
  5: {
    code: '05',
    shortTitle: 'Desbloqueo final',
    fullTitle: 'MISIÓN 05 — DESBLOQUEO FINAL',
    narrative:
      '¡Llegaron al núcleo del sistema! Los cuatro fragmentos recuperados son indispensables para reactivar la Central Digital, pero antes deben resolver el acertijo maestro.',
    objective:
      'Usá lo aprendido en las 4 misiones anteriores y los fragmentos de la bóveda para deducir los 4 caracteres de la clave final e ingresarla en la terminal.'
  }
};

export const BADGES: Record<MissionId, BadgeInfo> = {
  1: {
    id: 1,
    name: 'CAZADOR DE ARCHIVOS',
    missionTitle: 'Misión 01 — Archivo perdido',
    description: 'Identificó correctamente el formato editable y el documento completo.',
    fragmentTitle: 'Fragmento 01 — Regla de Extensión',
    fragmentCode: '.DOCX',
    fragmentRule: 'Archivo recuperado: informe_final.docx (documento de texto editable en Documentos).'
  },
  2: {
    id: 2,
    name: 'DESCIFRADOR DIGITAL',
    missionTitle: 'Misión 02 — Código secreto',
    description: 'Descifró múltiples patrones simultáneos en la secuencia lógica.',
    fragmentTitle: 'Fragmento 02 — Regla de Secuencia',
    fragmentCode: '14 · CYAN · ABAJO',
    fragmentRule:
      'Secuencia de bloques: 2 → 5 → 8 → 11 → 14 (color y dirección se repiten de a pares).'
  },
  3: {
    id: 3,
    name: 'DETECTIVE DIGITAL',
    missionTitle: 'Misión 03 — Detectives de la información',
    description: 'Verificó fuentes digitales con criterio crítico y evidencias.',
    fragmentTitle: 'Fragmento 03 — Sello de Confianza',
    fragmentCode: 'AUTOR + FECHA',
    fragmentRule: 'La información confiable identifica autor, fecha real y evidencias verificables.'
  },
  4: {
    id: 4,
    name: 'GUARDIÁN DIGITAL',
    missionTitle: 'Misión 04 — Alerta digital',
    description: 'Protegió la privacidad, las contraseñas y la convivencia en línea.',
    fragmentTitle: 'Fragmento 04 — Protocolo Seguro',
    fragmentCode: 'CERO DATOS',
    fragmentRule:
      'Proteger datos personales, respetar contraseñas ajenas y cerrar ventanas sospechosas.'
  },
  5: {
    id: 5,
    name: 'AGENTES DEL ÚLTIMO NIVEL',
    missionTitle: 'Misión 05 — Desbloqueo final',
    description: 'Reactivó la Central Digital combinando todas las habilidades TIC.',
    fragmentTitle: 'Llave Maestra Completa',
    fragmentCode: '43RS',
    fragmentRule: 'Central Digital recuperada al 100 %.'
  }
};

export const LEVEL1_FILES: SimulatedFile[] = [
  {
    id: 'informe-pdf',
    name: 'informe_final.pdf',
    extension: '.pdf',
    folder: 'Documentos',
    typeLabel: 'Documento portátil (solo lectura)',
    size: '1,4 MB',
    modifiedDate: '27/11/2026',
    isEditableText: false,
    previewText:
      'Informe Anual de Cierre — 5.º Grado. Archivo empaquetado para lectura e impresión. El sistema bloquea la edición directa del texto.',
    isCorrect: false,
    errorFeedback:
      '¡Estuviste muy cerca! Este archivo tiene el informe, pero el formato .pdf está pensado para leer o imprimir, no como documento de texto editable.'
  },
  {
    id: 'borrador-txt',
    name: 'informe_final_borrador.txt',
    extension: '.txt',
    folder: 'Respaldos',
    typeLabel: 'Texto sin formato (editable)',
    size: '18 KB',
    modifiedDate: '19/11/2026',
    isEditableText: true,
    previewText:
      'BORRADOR INCOMPLETO: Faltan las tablas de cierre y los datos finales de la Central Digital. No usar como versión definitiva.',
    isCorrect: false,
    errorFeedback:
      '¡Buen ojo con la edición! Pero si revisás la vista previa, este archivo es un borrador incompleto. Buscamos el informe final completo.'
  },
  {
    id: 'informe-docx',
    name: 'informe_final.docx',
    extension: '.docx',
    folder: 'Documentos',
    typeLabel: 'Documento de texto editable',
    size: '420 KB',
    modifiedDate: '29/11/2026',
    isEditableText: true,
    previewText:
      'INFORME FINAL COMPLETO — Cierre del Ciclo Lectivo. Incluye datos de respaldo de la Central Digital y autoriza edición completa del texto.',
    isCorrect: true,
    errorFeedback: ''
  },
  {
    id: 'presentacion-pptx',
    name: 'presentacion_cierre.pptx',
    extension: '.pptx',
    folder: 'Documentos',
    typeLabel: 'Presentación de diapositivas',
    size: '3,8 MB',
    modifiedDate: '25/11/2026',
    isEditableText: false,
    previewText:
      '12 diapositivas con fotos del acto de fin de año. Sirve para exponer en pantalla, pero no es un documento de texto con el informe.',
    isCorrect: false,
    errorFeedback:
      '¡Atención a la extensión! .pptx corresponde a una presentación con diapositivas, no a un documento de texto editable.'
  },
  {
    id: 'fotos-jpg',
    name: 'fotos_excursion.jpg',
    extension: '.jpg',
    folder: 'Multimedia',
    typeLabel: 'Imagen digital comprimida',
    size: '2,9 MB',
    modifiedDate: '14/10/2026',
    isEditableText: false,
    previewText:
      'Fotografía grupal frente al laboratorio de ciencias. Archivo gráfico sin texto editable.',
    isCorrect: false,
    errorFeedback:
      '¡Ups! Un archivo .jpg es una fotografía, no un documento de texto. Mirá las extensiones al final del nombre.'
  },
  {
    id: 'sonido-mp3',
    name: 'sonido_misterioso.mp3',
    extension: '.mp3',
    folder: 'Multimedia',
    typeLabel: 'Archivo de audio',
    size: '4,1 MB',
    modifiedDate: '08/11/2026',
    isEditableText: false,
    previewText:
      'Pista de audio de 01:42 min grabada durante el ensayo escolar. No contiene texto.',
    isCorrect: false,
    errorFeedback:
      '¡Alerta sonora! Los archivos .mp3 guardan música o grabaciones de voz, no informes de texto.'
  },
  {
    id: 'robot-png',
    name: 'dibujo_robot.png',
    extension: '.png',
    folder: 'Multimedia',
    typeLabel: 'Ilustración gráfica',
    size: '960 KB',
    modifiedDate: '21/11/2026',
    isEditableText: false,
    previewText:
      'Ilustración digital del robot mascota de Tecnología con fondo transparente.',
    isCorrect: false,
    errorFeedback:
      '¡Muy buen diseño, pero no es el informe! La extensión .png identifica imágenes e ilustraciones.'
  }
];

export const LEVEL1_HINTS: string[] = [
  'Prestá atención a las letras después del punto (la extensión): .jpg y .png son imágenes, .mp3 es audio y .pptx es una presentación.',
  'Aunque .pdf y .txt parecen posibles, uno no es editable como procesador de texto y el otro está incompleto. Revisá la vista previa del archivo .docx.'
];

export const LEVEL2_SEQUENCE: SequenceStep[] = [
  { step: 1, count: 2, color: 'cyan', direction: 'UP' },
  { step: 2, count: 5, color: 'orange', direction: 'RIGHT' },
  { step: 3, count: 8, color: 'orange', direction: 'RIGHT' },
  { step: 4, count: 11, color: 'cyan', direction: 'DOWN' }
];

export const LEVEL2_SOLUTION: Omit<SequenceStep, 'step'> = {
  count: 14,
  color: 'cyan',
  direction: 'DOWN'
};

export const LEVEL2_HINTS: string[] = [
  'Cada característica del módulo sigue su propia lógica: observá por separado la cantidad de bloques, el color y la dirección de la flecha.',
  'Fijate de cuánto en cuánto crece el número entre un nodo y el siguiente, y mirá cómo el color y las direcciones se repiten de a pares.'
];

export const LEVEL3_SOURCES: NewsSource[] = [
  {
    id: 'A',
    label: 'Fuente A',
    domain: 'cienciayambiente.edu.ar',
    publicationName: 'Revista Escolar de Ciencias',
    headline: 'Investigadores estudian bacterias marinas que ayudan a descomponer microplásticos',
    author: 'Lic. Martín Pereyra — Biólogo Marino',
    publishDate: '14 de noviembre de 2026',
    summary:
      'Durante 8 meses de pruebas en laboratorio, un equipo universitario observó que ciertas bacterias del océano logran fragmentar fibras plásticas muy pequeñas. Los especialistas explican que el proceso todavía es lento y que no reemplaza la reducción ni el reciclaje de plásticos.',
    evidence:
      'Referencia citada: Informe N.º 412 del Instituto Oceanográfico Nacional, con registros de laboratorio y fotografías de microscopio.',
    isReliable: true
  },
  {
    id: 'B',
    label: 'Fuente B',
    domain: 'noticiasvirales-hoy.net',
    publicationName: 'Portal Todo Viral',
    headline: '¡¡NO LO VAS A PODER CREER!! ¡¡UN BICHO MÁGICO ELIMINA TODA LA BASURA DEL PLANETA EN 24 HORAS!!',
    author: 'No especificado (Redacción)',
    publishDate: 'Sin fecha de publicación',
    summary:
      '¡TODOS LO OCULTAN! Según comentarios en redes sociales, encontraron una criatura secreta que hace desaparecer millones de toneladas de plástico en un solo día. ¡Compartí esta noticia urgente antes de que la borren de internet!',
    evidence: 'Sin estudios citados, sin enlaces comprobables ni pruebas científicas.',
    isReliable: false
  }
];

export const LEVEL3_JUSTIFICATIONS: JustificationOption[] = [
  {
    id: 'j1',
    text: 'Porque usa muchas mayúsculas y signos de exclamación para llamar la atención.',
    isCorrect: false
  },
  {
    id: 'j2',
    text: 'Porque identifica a su autor, tiene fecha concreta, explica con claridad y presenta evidencias.',
    isCorrect: true
  },
  {
    id: 'j3',
    text: 'Porque promete una solución mágica en 24 horas y pide compartirla rápido.',
    isCorrect: false
  },
  {
    id: 'j4',
    text: 'Porque oculta quién escribió la nota para proteger el secreto.',
    isCorrect: false
  }
];

export const LEVEL3_HINTS: string[] = [
  'Fijate bien en los datos de arriba y abajo de cada noticia: ¿quién la escribió, cuándo se publicó y qué pruebas muestra?',
  'Las noticias poco confiables suelen usar títulos exagerados ("¡NO LO VAS A PODER CREER!") y no muestran autor ni estudios que respalden lo que dicen.'
];

export const LEVEL4_SCENARIOS: DigitalScenario[] = [
  {
    id: 1,
    context: 'Chat dentro de un juego online',
    sender: 'Usuario desconocido: ProGamer_99',
    message:
      '"¡Jugás genial! Pasame la dirección de tu casa y el nombre de tu escuela así te mando un regalo sorpresa."',
    options: [
      {
        id: '1a',
        label: 'Responderle solo el nombre de tu escuela para agradecerle el elogio sin darle tu dirección.',
        isCorrect: false,
        feedback:
          '¡Cuidado! El nombre de tu escuela también es información privada que permite ubicarte en la vida real.'
      },
      {
        id: '1b',
        label: 'Inventarle la dirección de otro barrio para ver primero qué regalo quiere enviarte.',
        isCorrect: false,
        feedback:
          'Seguir la conversación con desconocidos que piden datos personales te expone a engaños; lo mejor es cortar el pedido.'
      },
      {
        id: '1c',
        label: 'Rechazar el pedido sin dar ningún dato personal y avisarle a un adulto responsable.',
        isCorrect: true,
        feedback:
          '¡Excelente decisión! Nunca compartimos dirección, escuela ni datos personales con personas desconocidas en línea.'
      }
    ]
  },
  {
    id: 2,
    context: 'Computadora compartida de la escuela',
    sender: 'Hallazgo en el monitor',
    message:
      'Al sentarte frente a la computadora del aula, ves un papel pegado con el usuario y la contraseña de un compañero escrita a mano.',
    options: [
      {
        id: '2a',
        label: 'No usar su cuenta, avisarle al docente o a tu compañero y retirar el papel.',
        isCorrect: true,
        feedback:
          '¡Perfecto! Cuidar las contraseñas propias y respetar las ajenas mantiene segura a toda la comunidad.'
      },
      {
        id: '2b',
        label: 'Entrar un momento a su perfil para avisarle desde adentro que olvidó cerrar sesión.',
        isCorrect: false,
        feedback:
          'Entrar a la cuenta de otra persona sin permiso invade su privacidad, incluso cuando la intención parece buena.'
      },
      {
        id: '2c',
        label: 'Dejar el papel pegado en el monitor para que tu compañero lo encuentre cuando vuelva.',
        isCorrect: false,
        feedback:
          'Si queda a la vista en una computadora compartida, otra persona podría leer la clave y usar su cuenta.'
      }
    ]
  },
  {
    id: 3,
    context: 'Grupo de mensajería escolar',
    sender: 'Mensaje reenviado por un compañero',
    message:
      'Te llega una foto incómoda de otra compañera y el mensaje dice: "¡Reenviala al grupo grande así nos reímos todos!"',
    options: [
      {
        id: '3a',
        label: 'Reenviarla al grupo grande porque otros compañeros ya la tienen en sus teléfonos.',
        isCorrect: false,
        feedback:
          'Reenviar una imagen sin permiso multiplica el daño y afecta la privacidad y el bienestar de la otra persona.'
      },
      {
        id: '3b',
        label: 'Negarte a reenviarla, frenar la cadena y recordar que no se comparten fotos ajenas.',
        isCorrect: true,
        feedback:
          '¡Muy bien! Ser un ciudadano digital responsable también significa cuidar y respetar a los demás en los grupos.'
      },
      {
        id: '3c',
        label: 'Guardarla en tu carpeta personal para mostrarla solo cuando hables con tus amigos.',
        isCorrect: false,
        feedback:
          'Guardar o mostrar imágenes privadas o incómodas de otras personas sin consentimiento tampoco es responsable.'
      }
    ]
  },
  {
    id: 4,
    context: 'Ventana emergente mientras investigás para una tarea',
    sender: 'Aviso brillante en pantalla',
    message:
      '"¡FELICITACIONES! Sos el visitante 1.000.000. Ganaste una tablet nueva. Ingresá tu nombre completo, teléfono y correo en 30 segundos."',
    options: [
      {
        id: '4a',
        label: 'Cerrar esa ventana emergente sin escribir datos y seguir buscando en sitios seguros.',
        isCorrect: true,
        feedback:
          '¡Alerta neutralizada! Reconociste un engaño digital y protegiste tus datos sin caer en la trampa.'
      },
      {
        id: '4b',
        label: 'Completar rápido el formulario antes de que termine el reloj para reclamar la tablet.',
        isCorrect: false,
        feedback:
          '¡Es una trampa clásica! Los sitios serios no regalan premios de la nada ni te apuran para pedirte datos personales.'
      },
      {
        id: '4c',
        label: 'Escribir solo tu nombre y correo electrónico para comprobar si el premio es verdadero.',
        isCorrect: false,
        feedback:
          'Entregar aunque sea un dato personal a un sitio dudoso puede generar estafas o mensajes no deseados.'
      }
    ]
  }
];

export const LEVEL4_HINTS: string[] = [
  'Pensá siempre en tres reglas de oro: proteger tus datos personales, respetar la privacidad de los demás y desconfiar de premios inesperados.',
  'Si una situación te apura, te pide dirección o contraseñas, o expone a un compañero sin su permiso, la opción segura siempre es frenar, no compartir y avisar.'
];

export const LEVEL5_MASTER_KEY = '43RS';

export const LEVEL5_HINTS: string[] = [
  'Cada posición de la clave (M1 a M4) se conecta en orden con las misiones 1, 2, 3 y 4. Si no recordás algún resultado, abrí la Bóveda de fragmentos o consultá las misiones anteriores desde el mapa superior.',
  'Fijate qué dato clave dejó cada desafío: en el 1 importa la extensión ganadora; en el 2, el ritmo constante de crecimiento entre nodos; en el 3, el boletín con autor, fecha y respaldo; y en el 4, la conducta que protege la privacidad.'
];
