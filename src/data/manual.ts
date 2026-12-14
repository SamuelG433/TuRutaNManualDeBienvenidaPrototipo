// Contenido del Manual de Bienvenida de Ruta N.
// Los textos están copiados EXACTOS del documento "Manual del empleado". No corregir aquí sin aprobación.
// **texto** = negrita · *texto* = itálica
import type { Manual } from "./types";

export const manual: Manual = {
  "config": {
    "paso_de_pagina": true,
    "colores_por_capitulo": true,
    "ultima_revision": null
  },
  "capitulos": [
    {
      "numero": "01",
      "titulo": "Llegaste a Ruta N",
      "color": "#0068ff",
      "tinta": "#ffffff",
      "tinta_numero": "#ffffff",
      "pagina": 4
    },
    {
      "numero": "02",
      "titulo": "¿Por qué estamos aquí?",
      "color": "#00b8a3",
      "tinta": "#253d36",
      "tinta_numero": "#253d36",
      "pagina": 10
    },
    {
      "numero": "03",
      "titulo": "Esta es nuestra N",
      "color": "#c0d400",
      "tinta": "#253d36",
      "tinta_numero": "#253d36",
      "pagina": 16
    },
    {
      "numero": "04",
      "titulo": "Conoce a quiénes hacen la Ruta",
      "color": "#ffca00",
      "tinta": "#253d36",
      "tinta_numero": "#253d36",
      "pagina": 22
    },
    {
      "numero": "05",
      "titulo": "Te estábamos esperando",
      "color": "#ff4c17",
      "tinta": "#ffffff",
      "tinta_numero": "#ffffff",
      "pagina": 26
    },
    {
      "numero": "06",
      "titulo": "Aquí nos cuidamos",
      "color": "#006152",
      "tinta": "#ffffff",
      "tinta_numero": "#ffffff",
      "pagina": 30
    },
    {
      "numero": "07",
      "titulo": "Tu primer recorrido",
      "color": "#000000",
      "tinta": "#ffffff",
      "tinta_numero": "#c0d400",
      "pagina": 32
    }
  ],
  "paginas": [
    {
      "numero": 1,
      "tipo": "portada",
      "antetitulo": "MANUAL DE BIENVENIDA",
      "titulo": "TU RUTA N",
      "subtitulo": "COMIENZA AQUÍ",
      "lineas": [
        "Conoce el lugar al que llegaste.",
        "Entiende por qué estamos aquí.",
        "Encuentra tu lugar en la Ruta."
      ],
      "frase": "Bienvenido/a un ecosistema que conecta oportunidades con el corazón de la gente."
    },
    {
      "numero": 2,
      "tipo": "imagen",
      "alt": "recepción del edificio Ruta N, personas llegando en su primer día"
    },
    {
      "numero": 3,
      "tipo": "texto",
      "bloques": [
        {
          "t": "title",
          "text": "Hoy comienza tu recorrido por Ruta N"
        },
        {
          "t": "toc"
        }
      ]
    },
    {
      "numero": 4,
      "tipo": "apertura",
      "capitulo": 0
    },
    {
      "numero": 5,
      "tipo": "texto",
      "capitulo": 0,
      "bloques": [
        {
          "t": "p",
          "text": "**1. Qué es Ruta N:** desde 2009 Ruta N es una entidad sin ánimo de lucro de carácter social, que ha sido el motor que articula el ecosistema de la ciencia, la tecnología, la innovación y el emprendimiento (CTI+E) como ejes del desarrollo económico y social del Distrito de Medellín."
        },
        {
          "t": "p",
          "text": "**2. Nuestro objetivo es:** consolidar a Medellín como el epicentro global de CTI+E acelerando su desarrollo económico y social."
        },
        {
          "t": "p",
          "text": "**3. Cómo lo hacemos.** desde nuestro rol como agencia articuladora del ecosistema Cti:"
        },
        {
          "t": "ul",
          "items": [
            "Conectamos empresas, academia, sector público, ciudadanía y aliados internacionales.",
            "Impulsamos emprendimientos y empresas de base tecnológica y facilitamos conexiones con inversión y conocimiento.",
            "Promovemos soluciones a retos de ciudad en ámbitos como salud, movilidad, economía circular y gestión de riesgos, entre otros."
          ],
          "lines": false
        }
      ]
    },
    {
      "numero": 6,
      "tipo": "texto",
      "capitulo": 0,
      "bloques": [
        {
          "t": "p",
          "text": "**Ruta N actúa como agencia articuladora:** identifica oportunidades y facilita que el conocimiento se conecte con necesidades reales. El resultado que buscamos es una ciudad más competitiva, con oportunidades y mejor calidad de vida. en nuestro papel como articulador lideramos e impulsamos un ecosistema vivo en el que empresas, academia, ciudadanía, cooperación internacional y sector público se conectan para crear soluciones de alto impacto que fortalezcan la competitividad y mejoren la calidad de vida en Medellín en ámbitos de movilidad, salud, economía circular y desastres naturales entre otros. También impulsa el crecimiento de startups de base tecnológica, con procesos de formación y acompañamiento, y la búsqueda de inversionistas que potencien sus empresas, con el fin de fortalecer el desarrollo industrial de la ciudad."
        },
        {
          "t": "p",
          "text": "**4. ¿Qué significa Ruta N para Medellín?:** oportunidades para la gente, para los emprendedores de base tecnológica y para la ciudad es esa vitrina que genera confianza a inversionistas y entidades extranjeras potenciando a Medellín a un mercado global."
        }
      ]
    },
    {
      "numero": 7,
      "tipo": "texto",
      "capitulo": 0,
      "bloques": [
        {
          "t": "p",
          "text": "**6. El edificio que a partir de hoy habitas:** nos sentimos muy orgullosos de nuestras instalaciones. Es el primer edificio público de Colombia con certificación LEED Gold y representa para la ciudad ese epicentro de ciencia, tecnología e innovación, ubicado en el corazón de la ciudad, que busca conectar a la ciudadanía con las oportunidades del ecosistema Cti, que trae un mejor mañana para todos."
        },
        {
          "t": "img",
          "alt": "fachada flotante, jardines y paredes verdes del edificio Ruta N",
          "size": "lg"
        }
      ]
    },
    {
      "numero": 8,
      "tipo": "texto",
      "capitulo": 0,
      "bloques": [
        {
          "t": "p",
          "text": "Nuestro edificio fue construido con una ubicación estratégica para aprovechar tanto los rayos solares como las corrientes de aire provenientes del nororiente. Tiene un sistema de aire adiabático que absorbe el aire exterior y lo reutiliza. La fachada del edificio de Ruta N es flotante, lo que permite la recirculación del aire por todos los niveles y nuestros jardines y paredes verdes ayudan a purificar el aire. Estos sistemas de ventilación permiten disminuir la temperatura del complejo entre 3° y 6°, de acuerdo a la temperatura externa y ahorrar más del 40% de electricidad. Además contamos con 420 **paneles** **solares** que abarcan 604 m², e impulsan nuestra eficiencia energética y compromiso con el medio ambiente."
        },
        {
          "t": "p",
          "text": "El Complejo Ruta N, es una infraestructura física (oficinas, coworking, laboratorios) que busca atraer talento y empresas de alta tecnología nacionales e internacionales de sectores intensivos en conocimiento, buscando ser un espacio de crecimiento CTi."
        }
      ]
    },
    {
      "numero": 9,
      "tipo": "texto",
      "capitulo": 0,
      "bloques": [
        {
          "t": "p",
          "text": "**7. Qué tipo de Institución somos:** la Corporación es una persona jurídica de naturaleza civil, de nacionalidad colombiana, sin ánimo de lucro, de utilidad común e interés social la cual se rige por las normas del derecho privado, la Ley 489 de 1998, las de ciencia, tecnología e innovación y por los presentes Estatutos."
        },
        {
          "t": "p",
          "text": "**8. Ubicación:** estamos en la zona norte de Medellín, cerca de instituciones académicas, centros de salud y espacios culturales. Esta ubicación favorece la conexión entre conocimiento, ciudad y oportunidades. El objetivo es convertir la zona norte de la ciudad en ese polígono especializado en CTi, donde Ruta N está en el centro."
        },
        {
          "t": "img",
          "alt": "zona norte de Medellín con el Complejo Ruta N al centro",
          "size": "md"
        }
      ]
    },
    {
      "numero": 10,
      "tipo": "apertura",
      "capitulo": 1
    },
    {
      "numero": 11,
      "tipo": "texto",
      "capitulo": 1,
      "bloques": [
        {
          "t": "p",
          "text": "**1. Nuestro propósito:** consolidar a Medellín como el epicentro global de CTI+E acelerando su desarrollo económico y social."
        },
        {
          "t": "p",
          "text": "**2. Nuestros lineamientos estratégicos:** tenemos 3 líneas estratégicas que son el lineamiento de nuestras acciones."
        },
        {
          "t": "ul",
          "items": [
            "**Dinamizar soluciones a grandes retos de ciudad,** a través de FutuMed, Govtech y alianzas estratégicas.",
            "**Habilitar la conexión con el mundo,** construyendo una visión compartida de ciudad a través de alianzas con impacto real como el C4RI, alineadas con agendas globales como los ODS, la digitalización y la sostenibilidad, en sectores como Smart Cities, Fintech, GovTech y HealthTech.",
            "**Acelerar el desarrollo de alto impacto** buscando que Medellín sea un epicentro global donde los negocios con enfoque en ciencia, tecnología e innovación (CTI) crezcan, escalen y transformen la ciudad. ¿Cómo lo hacemos?: impulsando el desarrollo de emprendimientos y empresas, y fortaleciendo el ecosistema de inversión en venture capital, conectando a inversionistas, startups y aliados estratégicos para multiplicar las oportunidades de crecimiento, a través de programas como como Medellín Next y Medellín Venture Capital."
          ],
          "lines": true
        }
      ]
    },
    {
      "numero": 12,
      "tipo": "texto",
      "capitulo": 1,
      "bloques": [
        {
          "t": "p",
          "text": "**3. Qué significa contribuir a que Medellín sea un referente de CTi+E:** significa que la corporación actúa como el motor **estratégico** y **articulador** para transformar la economía de la ciudad, pasando de un modelo tradicional a una economía del conocimiento."
        },
        {
          "t": "p",
          "text": "**4. Hablamos de articulación cuando:** nuestro rol principal es conectar a la academia, la empresa privada, el sector público (Estado) y la ciudadanía. Al unir estos actores, logramos que las investigaciones universitarias se conviertan en empresas reales, que el sector privado encuentre soluciones tecnológicas locales y que el gobierno cree políticas públicas efectivas para la innovación."
        },
        {
          "t": "p",
          "text": "**5. Hablamos de motor estratégico cuando:** atraemos talento, capital y empresas globales, promovemos fondos de capital de riesgo que inyectan recursos a emprendimientos locales."
        },
        {
          "t": "p",
          "text": "Cuando lideramos programas masivos de formación en habilidades tecnológicas y digitales que permitan a sus ciudadanos acceder a empleos de calidad en la industria tecnológica."
        }
      ]
    },
    {
      "numero": 13,
      "tipo": "texto",
      "capitulo": 1,
      "bloques": [
        {
          "t": "p",
          "text": "**6. Nuestros valores:**"
        },
        {
          "t": "values",
          "items": [
            {
              "nombre": "Integridad:",
              "texto": "hacemos lo correcto, incluso cuando nadie nos ve."
            },
            {
              "nombre": "Respeto:",
              "texto": "valoramos las diferencias, construimos desde la empatía."
            },
            {
              "nombre": "Compromiso:",
              "texto": "nos movemos con propósito y determinación para transformar las realidades de Medellín."
            }
          ]
        }
      ]
    },
    {
      "numero": 14,
      "tipo": "imagen",
      "capitulo": 1,
      "alt": "equipo de Ruta N trabajando junto en un espacio colaborativo"
    },
    {
      "numero": 15,
      "tipo": "texto",
      "capitulo": 1,
      "bloques": [
        {
          "t": "p",
          "text": "**7. Nuestra declaración de cultura:**"
        },
        {
          "t": "quote",
          "text": "“Somos la N que conecta oportunidades al corazón de la gente”.",
          "color": "#00b8a3"
        },
        {
          "t": "ul",
          "items": [
            "**Conecta:** porque somos articuladores. E internamente, cada área debe conectarse para lograr un objetivo común.",
            "**Oportunidades:** es lo que llevamos a la ciudadanía a partir de cada proyecto, y es la oportunidad que recibimos cada uno de los empleados de servir a nuestra ciudad desde el rol que ejercemos.",
            "**Al corazón:** porque nuestra intención como Corporación, es permanecer en el tiempo. Que las oportunidades generadas lleven bienestar y un mejor futuro para cada ciudadano y así mismo para cada emplead"
          ],
          "lines": false
        }
      ]
    },
    {
      "numero": 16,
      "tipo": "apertura",
      "capitulo": 2
    },
    {
      "numero": 17,
      "tipo": "texto",
      "capitulo": 2,
      "bloques": [
        {
          "t": "p",
          "text": "**1. Más que una letra, es nuestra filosofía como marca.** Si alguna vez te has preguntado qué significa la \"N\" en Ruta N, la respuesta es tan grande como nuestro propósito: **¡Es una ruta potenciada al infinito!**"
        },
        {
          "t": "p",
          "text": "En matemáticas, cuando un número está elevado a la \"N\", significa que su crecimiento es exponencial, sin límites. Y eso es exactamente lo que representa nuestra \"N\": **el impulso constante de seguir avanzando, creciendo y explorando sin fronteras.**"
        },
        {
          "t": "p",
          "text": "Nuestra \"N\" no es solo una letra, es el símbolo de un camino que nunca se detiene. Representa ese impulso que nos mueve a seguir explorando, a conectar mundos, a imaginar futuros posibles y a hacer que la innovación transforme la vida de todos."
        },
        {
          "t": "bign"
        }
      ]
    },
    {
      "numero": 18,
      "tipo": "texto",
      "capitulo": 2,
      "bloques": [
        {
          "t": "lead",
          "text": "**Tenemos 8 N´s. 8 formas de recorrer la Ruta:** porque en Ruta N, la \"N\" es de Innovación, sí, pero también de muchas otras cosas que nos definen:"
        },
        {
          "t": "ns",
          "items": [
            {
              "n": "1)",
              "color": "#0068ff",
              "tinta": "#ffffff",
              "text": "**Norte (azul)**: sabemos hacia dónde vamos. Porque tenemos un rumbo claro, una estrategia y un propósito que nos guía: la ciencia, la tecnología y la innovación, como motor para la transformación económica y social de Medellín."
            },
            {
              "n": "2)",
              "color": "#ff4c17",
              "tinta": "#ffffff",
              "text": "**Navegación (naranja)**: sabemos movernos. Porque exploramos nuevos caminos y nos atrevemos a trazar rutas hacia el futuro."
            },
            {
              "n": "3)",
              "color": "#c0d400",
              "tinta": "#253d36",
              "text": "**Novedad (verde eléctrico)**: buscamos nuevas posibilidades. Porque nos retamos todos los días a hacer las cosas de manera diferente."
            },
            {
              "n": "4)",
              "color": "#ffca00",
              "tinta": "#253d36",
              "text": "**Networking (amarillo)**: conectamos personas y oportunidades. Porque creemos en la fuerza de las conexiones y el trabajo en equipo."
            }
          ]
        }
      ]
    },
    {
      "numero": 19,
      "tipo": "texto",
      "capitulo": 2,
      "bloques": [
        {
          "t": "ns",
          "items": [
            {
              "n": "5)",
              "color": "#00b8a3",
              "tinta": "#253d36",
              "text": "**Neuronas** **(turquesa):** ponemos el conocimiento en movimiento. Porque aquí pensamos, creamos y soñamos en grande."
            },
            {
              "n": "6)",
              "color": "#000000",
              "tinta": "#ffffff",
              "text": "**Negocios** **(negro):** convertimos oportunidades en resultados. Porque potenciamos con un rumbo claro las pequeñas y grandes empresas."
            },
            {
              "n": "7)",
              "color": "#006152",
              "tinta": "#ffffff",
              "text": "**Nodos (verde):** articulamos el ecosistema. Porque enlazamos el mundo con la ciudad."
            },
            {
              "n": "8)",
              "color": "#ffffff",
              "tinta": "#253d36",
              "text": "**Nosotros (blanco):** entendemos que la Ruta la hacemos entre todos. Porque cada persona que ha sido parte de esta historia es lo que hace posible que Ruta N siga creciendo y llevando a Medellín cada vez más lejos."
            }
          ]
        }
      ]
    },
    {
      "numero": 20,
      "tipo": "texto",
      "capitulo": 2,
      "bloques": [
        {
          "t": "p",
          "text": "**2. La voz de Ruta N:** la vocería institucional contribuye al posicionamiento y la reputación. La dirección ejecutiva ejerce la vocería principal y puede designar voceros para asuntos específicos. Antes de hablar en nombre de la Corporación, verifica las orientaciones internas y el alcance de tu rol."
        },
        {
          "t": "p",
          "text": "**3. Las cuentas institucionales:** nuestras cuentas autorizadas en el ejercicio de la vocería institucional para informar y sensibilizar a la ciudadanía sobre nuestra operación, articulación y conocimiento sobre el ecosistema CTI+e, representan la voz de la entidad en los siguientes medios:"
        }
      ]
    },
    {
      "numero": 21,
      "tipo": "texto",
      "capitulo": 2,
      "bloques": [
        {
          "t": "accounts",
          "items": [
            {
              "nombre": "Instagram:",
              "url": "https://www.instagram.com/rutan_med/"
            },
            {
              "nombre": "Facebook:",
              "url": "https://web.facebook.com/RutaNmed/"
            },
            {
              "nombre": "LinkedIn:",
              "url": "https://www.linkedin.com/company/ruta-n-medellin/"
            },
            {
              "nombre": "YouTube:",
              "url": "https://www.youtube.com/user/RutaNVideo"
            },
            {
              "nombre": "X:",
              "url": "https://x.com/Ruta_n"
            }
          ]
        }
      ]
    },
    {
      "numero": 22,
      "tipo": "apertura",
      "capitulo": 3
    },
    {
      "numero": 23,
      "tipo": "texto",
      "capitulo": 3,
      "bloques": [
        {
          "t": "p",
          "text": "Ruta N reúne equipos con responsabilidades diferentes. Conocer quién hace qué ayuda a encontrar a la persona adecuada, compartir información y conectar iniciativas."
        },
        {
          "t": "h3",
          "text": "Tus primeros puntos de consulta"
        },
        {
          "t": "link",
          "text": "**Organigrama institucional:** consulta la estructura vigente de la Corporación:",
          "url": "https://rutanmedellin.org/hubfs/P%C3%A1gina%20Web%20Ruta%20N/Transparencia/01.%20Informaci%C3%B3n%20de%20la%20Entidad/02.%20Estructura%20org%C3%A1nica/OrganigramaEne2026.png?hsLang=es"
        },
        {
          "t": "link",
          "text": "**Directorio institucional:** utiliza el directorio vigente para ubicar contactos:",
          "url": "https://rutanmedellin.org/hubfs/P%C3%A1gina%20Web%20Ruta%20N/Transparencia/01.%20Informaci%C3%B3n%20de%20la%20Entidad/04.%20Directorio%20institucional%20y%20mecanismos%20para%20la%20atenci%C3%B3n%20al%20ciudadano%20y%20localizaci%C3%B3n%20f%C3%ADsica/DirectorioInstitucional2026.pdf?hsLang=es"
        },
        {
          "t": "p",
          "text": "Cada una de las áreas de la Corporación tiene su líder, el cual estará en tu proceso de inducción aclarando todas tus dudas y explicándote el alcance del área."
        }
      ]
    },
    {
      "numero": 24,
      "tipo": "texto",
      "capitulo": 3,
      "bloques": [
        {
          "t": "pull",
          "lead": "Una recomendación para trabajar conectados:",
          "text": "comparte los avances de tu equipo, pregunta qué están haciendo otras áreas y busca puntos de colaboración. La articulación que promovemos hacia la ciudad también empieza en nuestra forma de trabajar."
        }
      ],
      "centrado": true
    },
    {
      "numero": 25,
      "tipo": "imagen",
      "capitulo": 3,
      "alt": "líderes de área conversando con personas nuevas durante la inducción"
    },
    {
      "numero": 26,
      "tipo": "apertura",
      "capitulo": 4
    },
    {
      "numero": 27,
      "tipo": "texto",
      "capitulo": 4,
      "bloques": [
        {
          "t": "hm",
          "text": "1. Tu bienestar. “Esto es parte de la experiencia de hacer parte de Ruta N.”"
        },
        {
          "t": "p",
          "text": "**A. Beneficios (aplica para vinculados):** los empleados de Ruta N disfrutan de la política de bienestar **“Quiero estar”**, que son beneficios no constitutivos de salario:"
        },
        {
          "t": "ul",
          "items": [
            "Formación para la vida y el bienestar (2,7 SMLV): puedes utilizar este subsidio para formación blanda, salud y bienestar (pólizas de salud o complementarias, lentes recetados, entrenamientos deportivos), educación familiar, movilidad sostenible.",
            "Formación profesional (2,7 SMLV): formación alineada al rol.",
            "Reencuentro personal (0,3 SMLV): para espacios de reflexión, crecimiento personal o bienestar emocional.",
            "Préstamos para formación: financiación de posgrados o certificaciones con descuento por nómina."
          ],
          "lines": true
        }
      ]
    },
    {
      "numero": 28,
      "tipo": "texto",
      "capitulo": 4,
      "bloques": [
        {
          "t": "ledger",
          "items": [
            "Vacaciones legales: 15 días hábiles cada año",
            "1 día de vacaciones adicional por año laborado.",
            "Reencuentro personal: 2 días hábiles al año.",
            "Día del cumpleaños: 1/2 jornada en el mes.",
            "Cumpleaños de alguien importante: 1/2 jornada, hasta 3 veces en el año.",
            "Logros (propios o familiares): 1/2 jornada, hasta 2 veces al año.",
            "Diligencias personales: 2 medios días o 1 día completo al año.",
            "A Ruta N en bicicleta: 1 día libre por completar 30 días asistiendo en bicicleta.",
            "Maternidad/Paternidad: 5 días hábiles adicionales a la licencia legal.",
            "Adopción de mascota: 2 días hábiles",
            "Matrimonio: 3 días hábiles antes o después del matrimonio."
          ]
        }
      ]
    },
    {
      "numero": 29,
      "tipo": "imagen",
      "capitulo": 4,
      "alt": "persona llegando en bicicleta al edificio Ruta N"
    },
    {
      "numero": 30,
      "tipo": "apertura",
      "capitulo": 5
    },
    {
      "numero": 31,
      "tipo": "texto",
      "capitulo": 5,
      "bloques": [
        {
          "t": "p",
          "text": "El cuidado es compartido. Usa correctamente los elementos asignados para tu puesto y comunica a Seguridad y Salud en el Trabajo las necesidades que identifiques."
        },
        {
          "t": "h3",
          "text": "Cuida tu espacio y tu cuerpo:"
        },
        {
          "t": "ul",
          "items": [
            "Utiliza de forma correcta la silla ergonómica, el soporte para portátil, la pantalla alterna, los audífonos, el descansa pies y la iluminación disponibles según tu puesto.",
            "Mantén hábitos de higiene postural y participa en las actividades de bienestar y prevención que se programen."
          ],
          "lines": false
        },
        {
          "t": "box",
          "text": "**Convivencia y rutas de atención:** hay un reglamento interno, protocolos y rutas para reportar acoso laboral o abuso sexual, además de un Comité de Convivencia. Consulta las carteleras y acude a gestión humana para orientación. En situaciones de riesgo, utiliza los canales oficiales."
        },
        {
          "t": "img",
          "alt": "puesto de trabajo con silla ergonómica, soporte para portátil y pantalla alterna",
          "size": "sm"
        }
      ]
    },
    {
      "numero": 32,
      "tipo": "apertura",
      "capitulo": 6
    },
    {
      "numero": 33,
      "tipo": "texto",
      "capitulo": 6,
      "bloques": [
        {
          "t": "hm",
          "text": "Lo que necesitas saber al llegar:"
        },
        {
          "t": "checklist",
          "items": [
            "**1. Tarjeta de ingreso (vinculados y contratistas):** el primer día debes acercarte a la recepción, para que te hagan el registro biométrico y recibir tu tarjeta de acceso.",
            "**2. Carnet (vinculados):** gestión humana coordinará la toma de fotografía con marca y comunicaciones; para la sesión, lleva camisa blanca.",
            "**3. Parqueadero (vinculados):** solo debes informar las placas de tus vehículos a gestión humana para la autorización del ingreso.",
            "**4. Inducciones (vinculados):** recibirás un cronograma con las sesiones de las diferentes áreas y el formato para registrar su cumplimiento.",
            "**5. Evidencias (aplica para contratistas):** cada mes debes generar un informe de actividades con las evidencias, acompañado de tu cuenta de cobro y pago de seguridad social. Las evidencias deben ser subidas en una carpeta y debes incluir la ruta de acceso de la carpeta donde están alojadas."
          ]
        }
      ]
    },
    {
      "numero": 34,
      "tipo": "texto",
      "capitulo": 6,
      "bloques": [
        {
          "t": "close",
          "a": "Estamos felices de que hagas parte de este gran equipo.",
          "b": "Ruta N se nutrirá de tu conocimiento, tu experiencia y de todo lo que puedas aportar como ser humano a nuestro equipo. ¡Bienvenido!"
        }
      ],
      "centrado": true
    },
    {
      "numero": 35,
      "tipo": "contraportada",
      "capitulo": 6
    }
  ]
};
