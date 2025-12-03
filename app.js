// Estado de la aplicación
let currentBook = 'juan';
let currentChapter = 1;

// Elementos del DOM
const pageLeftContent = document.getElementById('page-left-content');
const pageRightContent = document.getElementById('page-right-content');
const prevPageButton = document.getElementById('prev-page');
const nextPageButton = document.getElementById('next-page');
const tooltip = document.getElementById('tooltip');
const commentsPanel = document.getElementById('comments-panel');
const panelOverlay = document.getElementById('panel-overlay');
const panelClose = document.getElementById('panel-close');
const panelTitle = document.getElementById('panel-title');
const panelExplanation = document.getElementById('panel-explanation');
const panelReferences = document.getElementById('panel-references');
const panelReferencesSection = document.getElementById('panel-references-section');

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    // Aplicar animación de entrada inicial
    const pageLeft = document.querySelector('.page-left');
    const pageRight = document.querySelector('.page-right');
    
    pageLeft.classList.add('entering');
    pageRight.classList.add('entering');
    
    setTimeout(() => {
        pageLeft.classList.remove('entering');
        pageRight.classList.remove('entering');
    }, 800);
    
    loadChapter();
    setupEventListeners();
});

// Configurar event listeners
function setupEventListeners() {
    // Navegación de capítulos con flechas laterales
    prevPageButton.addEventListener('click', () => {
        if (currentChapter > 1) {
            currentChapter--;
            loadChapter();
        }
    });

    nextPageButton.addEventListener('click', () => {
        const maxChapters = bibleData[currentBook].chapters.length;
        if (currentChapter < maxChapters) {
            currentChapter++;
            loadChapter();
        }
    });

    // Cerrar tooltip al hacer click fuera
    document.addEventListener('click', (e) => {
        if (!e.target.classList.contains('annotated')) {
            hideTooltip();
        }
    });

    // Event listeners para el panel de comentarios
    panelClose.addEventListener('click', closeCommentsPanel);
    panelOverlay.addEventListener('click', closeCommentsPanel);
    
    // Cerrar panel con tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCommentsPanel();
        }
    });
}

// Cargar capítulo
function loadChapter() {
    const book = bibleData[currentBook];
    const chapter = book.chapters[currentChapter - 1];

    if (!chapter) {
        pageLeftContent.innerHTML = '<p class="loading">Capítulo no disponible</p>';
        pageRightContent.innerHTML = '';
        return;
    }

    // Actualizar estado de los botones de navegación
    prevPageButton.disabled = currentChapter === 1;
    nextPageButton.disabled = currentChapter === book.chapters.length;

    // Aplicar animación de voltear páginas
    const pageLeft = document.querySelector('.page-left');
    const pageRight = document.querySelector('.page-right');
    
    // Agregar clase de animación
    pageLeft.classList.add('flipping');
    pageRight.classList.add('flipping');

    // Esperar a que termine la animación para cambiar el contenido
    setTimeout(() => {
        // Renderizar el contenido en dos páginas
        renderChapterInTwoPages(book.name, chapter);
        
        // Quitar clase flipping y agregar entering
        pageLeft.classList.remove('flipping');
        pageRight.classList.remove('flipping');
        pageLeft.classList.add('entering');
        pageRight.classList.add('entering');
        
        // Quitar clase entering después de la animación
        setTimeout(() => {
            pageLeft.classList.remove('entering');
            pageRight.classList.remove('entering');
        }, 800);
    }, 400);

    // Scroll al inicio
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Renderizar capítulo en dos páginas
function renderChapterInTwoPages(bookName, chapter) {
    const title = `<h2 class="chapter-title">${bookName} - Capítulo ${currentChapter}</h2>`;
    
    let versesHtml = '';
    chapter.verses.forEach((verse, index) => {
        const verseNumber = index + 1;
        const verseText = processVerseText(verse.text, verse.annotations || []);
        
        versesHtml += `
            <div class="verse">
                <span class="verse-number">${verseNumber}</span>
                <span class="verse-text">${verseText}</span>
            </div>
        `;
    });

    // Dividir versículos entre las dos páginas
    const verses = chapter.verses;
    const midPoint = Math.ceil(verses.length / 2);
    
    // Página izquierda
    let leftPageHtml = title;
    for (let i = 0; i < midPoint; i++) {
        const verseNumber = i + 1;
        const verseText = processVerseText(verses[i].text, verses[i].annotations || []);
        leftPageHtml += `
            <div class="verse">
                <span class="verse-number">${verseNumber}</span>
                <span class="verse-text">${verseText}</span>
            </div>
        `;
    }
    
    // Página derecha
    let rightPageHtml = '';
    for (let i = midPoint; i < verses.length; i++) {
        const verseNumber = i + 1;
        const verseText = processVerseText(verses[i].text, verses[i].annotations || []);
        rightPageHtml += `
            <div class="verse">
                <span class="verse-number">${verseNumber}</span>
                <span class="verse-text">${verseText}</span>
            </div>
        `;
    }

    pageLeftContent.innerHTML = leftPageHtml;
    pageRightContent.innerHTML = rightPageHtml;

    // Agregar event listeners a las palabras anotadas
    setupAnnotationListeners();
}

// Procesar texto del versículo con anotaciones
function processVerseText(text, annotations) {
    if (annotations.length === 0) {
        return text;
    }

    let processedText = text;
    
    // Ordenar anotaciones por posición (de mayor a menor para no alterar índices)
    annotations.sort((a, b) => b.position - a.position);

    annotations.forEach(annotation => {
        const word = annotation.word;
        const annotationData = JSON.stringify({
            title: annotation.title,
            explanation: annotation.explanation,
            references: annotation.references || []
        }).replace(/"/g, '&quot;');

        // Buscar la palabra en el texto y envolver en span
        const regex = new RegExp(`\\b(${word})\\b`, 'gi');
        processedText = processedText.replace(regex, 
            `<span class="annotated" data-annotation='${annotationData}'>$1</span>`
        );
    });

    return processedText;
}

// Configurar listeners para anotaciones
function setupAnnotationListeners() {
    const annotatedWords = document.querySelectorAll('.annotated');
    
    annotatedWords.forEach(word => {
        // Click para abrir panel de comentarios (estilo Wikipedia)
        word.addEventListener('click', (e) => {
            e.stopPropagation();
            openCommentsPanel(e.target.dataset.annotation);
            hideTooltip();
        });

        // Hover para mostrar tooltip de preview
        word.addEventListener('mouseenter', (e) => {
            showTooltip(e.target, e.target.dataset.annotation);
        });

        word.addEventListener('mouseleave', () => {
            hideTooltip();
        });
    });
}

// Mostrar tooltip
function showTooltip(element, annotationData) {
    try {
        const data = JSON.parse(annotationData.replace(/&quot;/g, '"'));
        
        // Actualizar contenido del tooltip
        const tooltipTitle = tooltip.querySelector('.tooltip-title');
        const tooltipText = tooltip.querySelector('.tooltip-text');
        const tooltipReferences = tooltip.querySelector('.tooltip-references');

        tooltipTitle.textContent = data.title;
        tooltipText.textContent = data.explanation;

        if (data.references && data.references.length > 0) {
            tooltipReferences.innerHTML = `<strong>Referencias bíblicas:</strong> ${data.references.join(', ')}`;
        } else {
            tooltipReferences.innerHTML = '';
        }

        // Posicionar tooltip
        positionTooltip(element);

        // Mostrar tooltip
        tooltip.classList.add('show');
    } catch (error) {
        console.error('Error al mostrar tooltip:', error);
    }
}

// Posicionar tooltip
function positionTooltip(element) {
    const rect = element.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();

    let top = rect.bottom + window.scrollY + 10;
    let left = rect.left + window.scrollX + (rect.width / 2) - (tooltipRect.width / 2);

    // Ajustar si se sale de la pantalla
    if (left < 10) left = 10;
    if (left + tooltipRect.width > window.innerWidth - 10) {
        left = window.innerWidth - tooltipRect.width - 10;
    }

    // Si no hay espacio abajo, mostrar arriba
    if (top + tooltipRect.height > window.innerHeight + window.scrollY) {
        top = rect.top + window.scrollY - tooltipRect.height - 10;
    }

    tooltip.style.top = `${top}px`;
    tooltip.style.left = `${left}px`;
}

// Ocultar tooltip
function hideTooltip() {
    tooltip.classList.remove('show');
}

// Abrir panel de comentarios (estilo Wikipedia)
function openCommentsPanel(annotationData) {
    try {
        const data = JSON.parse(annotationData.replace(/&quot;/g, '"'));
        
        // Actualizar contenido del panel
        panelTitle.textContent = data.title;
        panelExplanation.textContent = data.explanation;
        
        // Actualizar referencias
        if (data.references && data.references.length > 0) {
            panelReferences.innerHTML = data.references
                .map(ref => `<li>${ref}</li>`)
                .join('');
            panelReferencesSection.style.display = 'block';
        } else {
            panelReferencesSection.style.display = 'none';
        }
        
        // Mostrar panel
        commentsPanel.classList.add('active');
        document.body.style.overflow = 'hidden';
    } catch (error) {
        console.error('Error al abrir panel de comentarios:', error);
    }
}

// Cerrar panel de comentarios
function closeCommentsPanel() {
    commentsPanel.classList.remove('active');
    document.body.style.overflow = '';
}

// Mantener tooltip visible al pasar el mouse sobre él
tooltip.addEventListener('mouseenter', () => {
    tooltip.classList.add('show');
});

tooltip.addEventListener('mouseleave', () => {
    hideTooltip();
});
