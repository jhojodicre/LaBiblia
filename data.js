// Base de datos de la Biblia con anotaciones exegéticas
const bibleData = {
    juan: {
        name: "Evangelio según San Juan",
        chapters: [
            {
                number: 1,
                verses: [
                    {
                        text: "En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios.",
                        annotations: [
                            {
                                word: "principio",
                                title: "ἀρχή (arjé) - Principio",
                                explanation: "El término griego 'arjé' no se refiere a un comienzo temporal, sino al origen fundamental de todas las cosas. Juan utiliza este término para conectar con Génesis 1:1 y establecer la preexistencia eterna del Logos.",
                                references: ["Génesis 1:1", "Proverbios 8:22-23", "Colosenses 1:17"]
                            },
                            {
                                word: "Verbo",
                                title: "Λόγος (Logos) - La Palabra",
                                explanation: "El 'Logos' en la filosofía griega representaba la razón divina que gobierna el cosmos. Juan lo identifica con Jesucristo, como la expresión personal y eterna de Dios. No es meramente una palabra hablada, sino la revelación viva de Dios mismo.",
                                references: ["Juan 1:14", "Apocalipsis 19:13", "Hebreos 1:1-3", "1 Juan 1:1"]
                            },
                            {
                                word: "Dios",
                                title: "Θεός (Theós) - Naturaleza divina",
                                explanation: "La estructura griega 'kai Theos en ho Logos' afirma tanto la distinción personal del Logos respecto al Padre como su plena deidad. El Verbo posee la misma naturaleza divina que Dios Padre.",
                                references: ["Filipenses 2:6", "Colosenses 2:9", "Hebreos 1:8"]
                            }
                        ]
                    },
                    {
                        text: "Este era en el principio con Dios.",
                        annotations: [
                            {
                                word: "era",
                                title: "ἦν (en) - Existencia continua",
                                explanation: "Juan usa el verbo imperfecto griego 'en' para expresar existencia continua y eterna, no un comienzo en el tiempo. Subraya la coexistencia eterna del Logos con el Padre.",
                                references: ["Juan 8:58", "Juan 17:5"]
                            }
                        ]
                    },
                    {
                        text: "Todas las cosas por él fueron hechas, y sin él nada de lo que ha sido hecho, fue hecho.",
                        annotations: [
                            {
                                word: "hechas",
                                title: "γίνομαι (gínomai) - Creación",
                                explanation: "El verbo griego enfatiza que el Logos fue el agente activo en la creación de todas las cosas. Esto establece la supremacía absoluta de Cristo sobre toda la creación.",
                                references: ["Colosenses 1:16", "Hebreos 1:2", "Génesis 1:1"]
                            }
                        ]
                    },
                    {
                        text: "En él estaba la vida, y la vida era la luz de los hombres.",
                        annotations: [
                            {
                                word: "vida",
                                title: "ζωή (zoé) - Vida divina",
                                explanation: "No se trata simplemente de existencia biológica, sino de la vida divina, eterna y espiritual que solo Dios posee y puede impartir. Juan presenta esta vida como la fuente de iluminación espiritual.",
                                references: ["Juan 5:26", "Juan 14:6", "1 Juan 5:11-12"]
                            },
                            {
                                word: "luz",
                                title: "φῶς (phós) - Luz reveladora",
                                explanation: "La luz simboliza la revelación de Dios, la verdad divina que disipa las tinieblas de la ignorancia espiritual y el pecado. Cristo es presentado como la luz que ilumina a toda persona.",
                                references: ["Juan 8:12", "Juan 9:5", "Isaías 9:2", "1 Juan 1:5"]
                            }
                        ]
                    },
                    {
                        text: "La luz en las tinieblas resplandece, y las tinieblas no prevalecieron contra ella.",
                        annotations: [
                            {
                                word: "tinieblas",
                                title: "σκοτία (skotía) - Oscuridad espiritual",
                                explanation: "Las tinieblas representan la esfera del mal, la ignorancia espiritual y la separación de Dios. El término tiene implicaciones morales y espirituales profundas en el pensamiento juanino.",
                                references: ["Juan 3:19", "Juan 12:35", "Efesios 5:8", "1 Juan 2:8-9"]
                            },
                            {
                                word: "prevalecieron",
                                title: "κατέλαβεν (katelaben) - No la comprendieron",
                                explanation: "Este verbo griego puede significar tanto 'comprender' como 'dominar'. Ambos sentidos son válidos: las tinieblas ni entendieron ni pudieron vencer a la luz. Sugiere tanto rechazo como impotencia ante Cristo.",
                                references: ["Juan 12:35", "1 Corintios 2:14"]
                            }
                        ]
                    },
                    {
                        text: "Hubo un hombre enviado de Dios, el cual se llamaba Juan.",
                        annotations: [
                            {
                                word: "Juan",
                                title: "Juan el Bautista - Precursor",
                                explanation: "Juan el Bautista fue el último y más grande de los profetas del Antiguo Testamento. Su ministerio marcó la transición entre las dos alianzas y preparó el camino para la manifestación del Mesías.",
                                references: ["Mateo 11:11", "Marcos 1:2-8", "Lucas 1:76"]
                            }
                        ]
                    },
                    {
                        text: "Este vino por testimonio, para que diese testimonio de la luz, a fin de que todos creyesen por él.",
                        annotations: [
                            {
                                word: "testimonio",
                                title: "μαρτυρία (martyría) - Testimonio",
                                explanation: "El testimonio es un concepto central en el Evangelio de Juan. Juan el Bautista fue testigo ocular del Mesías y su función era señalar a Cristo, no a sí mismo. Este patrón de testimonio se repite a lo largo del evangelio.",
                                references: ["Juan 1:19", "Juan 1:32", "Juan 5:33"]
                            }
                        ]
                    },
                    {
                        text: "No era él la luz, sino para que diese testimonio de la luz.",
                        annotations: []
                    },
                    {
                        text: "Aquella luz verdadera, que alumbra a todo hombre, venía a este mundo.",
                        annotations: [
                            {
                                word: "verdadera",
                                title: "ἀληθινός (alethinós) - Genuino",
                                explanation: "No significa 'verdadero' en contraste con 'falso', sino 'genuino' o 'real' en contraste con sombras o símbolos. Cristo es la realidad última a la que todo lo demás apunta.",
                                references: ["Juan 6:32", "Hebreos 8:2", "Hebreos 9:24"]
                            }
                        ]
                    },
                    {
                        text: "En el mundo estaba, y el mundo por él fue hecho; pero el mundo no le conoció.",
                        annotations: [
                            {
                                word: "mundo",
                                title: "κόσμος (kósmos) - El orden creado",
                                explanation: "En Juan, 'cosmos' tiene múltiples significados: la creación física, la humanidad, y el sistema hostil a Dios. Aquí incluye tanto el mundo físico que Cristo creó como la humanidad que lo rechazó.",
                                references: ["Juan 3:16", "Juan 15:18", "1 Juan 2:15"]
                            },
                            {
                                word: "conoció",
                                title: "γινώσκω (ginósko) - Conocimiento relacional",
                                explanation: "No es conocimiento intelectual sino relacional. El mundo no reconoció ni aceptó a su Creador. Implica rechazo deliberado más que simple ignorancia.",
                                references: ["Juan 17:3", "Mateo 7:23", "1 Corintios 1:21"]
                            }
                        ]
                    },
                    {
                        text: "A lo suyo vino, y los suyos no le recibieron.",
                        annotations: [
                            {
                                word: "suyos",
                                title: "El pueblo de Israel",
                                explanation: "Cristo vino primero a su propio pueblo, Israel, con quien Dios había establecido pacto. La tragedia es que aquellos que esperaban al Mesías no lo reconocieron cuando vino.",
                                references: ["Mateo 15:24", "Romanos 9:4-5", "Hechos 3:26"]
                            }
                        ]
                    },
                    {
                        text: "Mas a todos los que le recibieron, a los que creen en su nombre, les dio potestad de ser hechos hijos de Dios;",
                        annotations: [
                            {
                                word: "recibieron",
                                title: "λαμβάνω (lambáno) - Recibir activamente",
                                explanation: "Recibir a Cristo implica una acción deliberada de fe y aceptación. No es pasivo sino una respuesta activa de confianza y compromiso personal.",
                                references: ["Juan 5:43", "Colosenses 2:6", "Apocalipsis 3:20"]
                            },
                            {
                                word: "potestad",
                                title: "ἐξουσία (exousía) - Autoridad/Derecho",
                                explanation: "No es simplemente capacidad, sino el derecho legal y la autoridad para convertirse en hijos de Dios. Es un privilegio otorgado por gracia divina.",
                                references: ["Gálatas 4:5-7", "Romanos 8:15-17", "Efesios 1:5"]
                            },
                            {
                                word: "hijos",
                                title: "τέκνα (tékna) - Hijos nacidos",
                                explanation: "Juan usa 'tékna' (hijos nacidos) en lugar de 'huíoi' (hijos adoptados). Enfatiza el nuevo nacimiento espiritual, una regeneración real por el Espíritu de Dios.",
                                references: ["Juan 3:3-7", "1 Juan 3:1-2", "2 Corintios 5:17"]
                            }
                        ]
                    },
                    {
                        text: "los cuales no son engendrados de sangre, ni de voluntad de carne, ni de voluntad de varón, sino de Dios.",
                        annotations: [
                            {
                                word: "engendrados",
                                title: "γεννάω (gennáo) - Nacimiento divino",
                                explanation: "Juan enfatiza que el nuevo nacimiento es completamente obra de Dios, no de esfuerzo humano, herencia, deseo natural o voluntad humana. Es un acto soberano de regeneración divina.",
                                references: ["Juan 3:5-8", "Santiago 1:18", "1 Pedro 1:23", "Tito 3:5"]
                            }
                        ]
                    },
                    {
                        text: "Y aquel Verbo fue hecho carne, y habitó entre nosotros (y vimos su gloria, gloria como del unigénito del Padre), lleno de gracia y de verdad.",
                        annotations: [
                            {
                                word: "carne",
                                title: "σάρξ (sárx) - Encarnación",
                                explanation: "El Logos eterno asumió naturaleza humana completa. La palabra 'carne' enfatiza la realidad plena de la humanidad de Cristo, no una apariencia. Es el misterio central de la fe cristiana.",
                                references: ["Filipenses 2:6-8", "1 Timoteo 3:16", "Hebreos 2:14-17", "1 Juan 4:2"]
                            },
                            {
                                word: "habitó",
                                title: "σκηνόω (skenóo) - Tabernaculizó",
                                explanation: "Literalmente 'puso su tabernáculo'. Alude al tabernáculo del desierto donde habitaba la presencia de Dios. Cristo es ahora el lugar de encuentro entre Dios y la humanidad.",
                                references: ["Éxodo 25:8", "Éxodo 40:34", "2 Corintios 5:19", "Apocalipsis 21:3"]
                            },
                            {
                                word: "gloria",
                                title: "δόξα (dóxa) - Gloria divina",
                                explanation: "La gloria de Dios manifestada en Cristo no era esplendor externo sino la revelación de su carácter divino: amor, verdad, gracia. Los discípulos fueron testigos oculares de su deidad.",
                                references: ["Juan 2:11", "Juan 17:5", "2 Pedro 1:16-18", "Hebreos 1:3"]
                            },
                            {
                                word: "unigénito",
                                title: "μονογενής (monogenés) - Único en su género",
                                explanation: "No significa 'generado' en sentido temporal, sino 'único', 'singular'. Cristo tiene una relación única con el Padre que nadie más posee. Es el Hijo único y especial de Dios.",
                                references: ["Juan 3:16", "Juan 3:18", "1 Juan 4:9", "Hebreos 11:17"]
                            },
                            {
                                word: "gracia",
                                title: "χάρις (járis) - Favor inmerecido",
                                explanation: "La gracia es el favor y la bondad inmerecidos de Dios hacia la humanidad pecadora. Cristo vino como la expresión plena y final de la gracia divina.",
                                references: ["Juan 1:16-17", "Romanos 5:15", "Efesios 2:8", "Tito 2:11"]
                            }
                        ]
                    }
                ]
            },
            {
                number: 2,
                verses: [
                    {
                        text: "Al tercer día se hicieron unas bodas en Caná de Galilea; y estaba allí la madre de Jesús.",
                        annotations: [
                            {
                                word: "tercer día",
                                title: "Significado simbólico",
                                explanation: "El 'tercer día' puede tener significado simbólico en la Escritura, anticipando la resurrección. También conecta este evento con los días previos del testimonio de Juan y el llamado de los discípulos.",
                                references: ["Juan 2:19", "Oseas 6:2", "Lucas 24:7"]
                            },
                            {
                                word: "Caná",
                                title: "Primera señal milagrosa",
                                explanation: "Caná de Galilea fue el lugar donde Jesús realizó su primer milagro público. Este pueblo representa el comienzo del ministerio de señales de Jesús que revelan su gloria.",
                                references: ["Juan 4:46", "Josué 19:28"]
                            }
                        ]
                    },
                    {
                        text: "Y fueron también invitados a las bodas Jesús y sus discípulos.",
                        annotations: []
                    },
                    {
                        text: "Y faltando el vino, la madre de Jesús le dijo: No tienen vino.",
                        annotations: [
                            {
                                word: "vino",
                                title: "Simbolismo del vino",
                                explanation: "El vino en la Escritura simboliza alegría, bendición y comunión. Su falta en una boda representaría vergüenza social y festejo incompleto. El vino nuevo de Cristo simboliza la nueva alianza y la abundancia del reino de Dios.",
                                references: ["Salmos 104:15", "Isaías 25:6", "Mateo 9:17", "Marcos 14:25"]
                            }
                        ]
                    }
                ]
            }
        ]
    }
};
