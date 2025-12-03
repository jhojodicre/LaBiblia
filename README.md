# La Biblia - Estudio Interactivo

Una aplicación web para el estudio de la Biblia con anotaciones exegéticas interactivas.

## 🚀 Características

- **Texto bíblico completo**: Comenzando con el Evangelio de Juan
- **Anotaciones exegéticas**: Cada palabra importante tiene comentarios detallados
- **Tooltips interactivos**: Al pasar el mouse sobre palabras marcadas, aparecen explicaciones
- **Referencias cruzadas**: Enlaces a otros pasajes bíblicos relacionados
- **Navegación intuitiva**: Fácil navegación entre capítulos
- **Diseño responsivo**: Funciona en desktop, tablet y móvil

## 📖 Cómo usar

1. Abre el archivo `index.html` en tu navegador web
2. Lee el texto bíblico
3. Pasa el mouse sobre las palabras marcadas con `※` para ver anotaciones
4. Navega entre capítulos usando los botones

## 🛠️ Estructura del proyecto

```
LaBiblia/
│
├── index.html      # Estructura HTML principal
├── styles.css      # Estilos y diseño
├── app.js          # Lógica de la aplicación
├── data.js         # Base de datos con textos y anotaciones
└── README.md       # Este archivo
```

## 📝 Características de las anotaciones

Cada palabra anotada incluye:

- **Término original**: Palabra en griego/hebreo con transliteración
- **Explicación exegética**: Contexto teológico e histórico
- **Referencias bíblicas**: Otros pasajes relacionados
- **Etimología**: Significado profundo del término

## 🔮 Próximas mejoras

- [ ] Agregar más libros de la Biblia
- [ ] Sistema de búsqueda
- [ ] Modo oscuro
- [ ] Marcadores y notas personales
- [ ] Comparación de versiones
- [ ] Exportar estudios

## 💡 Cómo agregar contenido

Para agregar más capítulos o libros, edita el archivo `data.js`:

```javascript
const bibleData = {
    nombreLibro: {
        name: "Nombre completo del libro",
        chapters: [
            {
                number: 1,
                verses: [
                    {
                        text: "Texto del versículo...",
                        annotations: [
                            {
                                word: "palabra",
                                title: "Título de la anotación",
                                explanation: "Explicación detallada...",
                                references: ["Ref 1:1", "Ref 2:3"]
                            }
                        ]
                    }
                ]
            }
        ]
    }
};
```

## 📚 Versión actual

**v1.0** - Evangelio de Juan, Capítulos 1-2 (parcial)

---

*Proyecto en desarrollo continuo*
