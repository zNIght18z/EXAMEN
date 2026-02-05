/**
 * Script.js - Funciones JavaScript reutilizables para todas las páginas
 * Incluye utilidades comunes y funciones de validación
 * Consolidación de todo el código JavaScript del proyecto
 */

// Objeto de utilidades globales
const Utils = {
    /**
     * Valida un correo electrónico
     * @param {string} email - El correo a validar
     * @returns {boolean}
     */
    validarEmail: function(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    /**
     * Valida un teléfono
     * @param {string} telefono - El teléfono a validar
     * @returns {boolean}
     */
    validarTelefono: function(telefono) {
        const regex = /^[0-9]{7,}$/;
        return regex.test(telefono.replace(/[-\s]/g, ''));
    },

    /**
     * Escapa caracteres HTML
     * @param {string} text - El texto a escapar
     * @returns {string}
     */
    escapeHtml: function(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    },

    /**
     * Convierte color HEX a RGB
     * @param {string} hex - Color en formato HEX
     * @returns {object}
     */
    hexToRgb: function(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 255, g: 255, b: 255 };
    },

    /**
     * Calcula el brillo de un color
     * @param {string} hex - Color en formato HEX
     * @returns {number}
     */
    calcularBrillo: function(hex) {
        const rgb = this.hexToRgb(hex);
        return (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
    },

    /**
     * Muestra un mensaje de notificación
     * @param {string} mensaje - El mensaje a mostrar
     * @param {string} tipo - Tipo: 'success', 'error', 'info', 'warning'
     * @param {number} duracion - Duración en milisegundos
     */
    mostrarNotificacion: function(mensaje, tipo = 'info', duracion = 3000) {
        const div = document.createElement('div');
        div.className = `notificacion notificacion-${tipo}`;
        div.textContent = mensaje;
        
        // Estilos básicos
        div.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 5px;
            color: white;
            z-index: 9999;
            animation: slideIn 0.3s ease;
            font-weight: bold;
        `;

        // Colores por tipo
        const colores = {
            success: '#4caf50',
            error: '#f44336',
            info: '#2196F3',
            warning: '#ff9800'
        };

        div.style.backgroundColor = colores[tipo] || colores.info;
        document.body.appendChild(div);

        setTimeout(() => {
            div.remove();
        }, duracion);
    },

    /**
     * Guarda datos en localStorage
     * @param {string} clave - La clave
     * @param {any} valor - El valor a guardar
     */
    guardarEnLocal: function(clave, valor) {
        try {
            localStorage.setItem(clave, JSON.stringify(valor));
        } catch (e) {
            console.error('Error al guardar en localStorage:', e);
        }
    },

    /**
     * Obtiene datos de localStorage
     * @param {string} clave - La clave
     * @returns {any}
     */
    obtenerDelLocal: function(clave) {
        try {
            const valor = localStorage.getItem(clave);
            return valor ? JSON.parse(valor) : null;
        } catch (e) {
            console.error('Error al obtener de localStorage:', e);
            return null;
        }
    },

    /**
     * Elimina datos de localStorage
     * @param {string} clave - La clave
     */
    eliminarDelLocal: function(clave) {
        try {
            localStorage.removeItem(clave);
        } catch (e) {
            console.error('Error al eliminar de localStorage:', e);
        }
    },

    /**
     * Formatea una fecha
     * @param {Date} fecha - La fecha
     * @param {string} formato - El formato (ej: 'dd/mm/yyyy')
     * @returns {string}
     */
    formatearFecha: function(fecha, formato = 'dd/mm/yyyy') {
        const opciones = {
            'dd/mm/yyyy': new Intl.DateTimeFormat('es-ES').format(fecha),
            'yyyy-mm-dd': fecha.toISOString().split('T')[0],
            'completo': new Intl.DateTimeFormat('es-ES', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }).format(fecha)
        };
        return opciones[formato] || opciones['completo'];
    }
};

// ========================================
// PÁGINA 2 - TABLAS DE MULTIPLICAR
// ========================================

/**
 * Genera las tablas de multiplicar del 1 al 20 usando while
 * Formato: 5 renglones x 4 columnas (grid)
 */
function generarTablas() {
    const container = document.getElementById('tablasContainer');
    if (!container) return;
    
    let i = 1;
    while (i <= 20) {
        const tablaDiv = document.createElement('div');
        tablaDiv.className = 'tabla-container';
        
        let contenido = `<h3>Tabla del ${i}</h3>`;
        
        let j = 1;
        while (j <= 10) {
            const resultado = i * j;
            contenido += `<p>${i} × ${j} = <strong>${resultado}</strong></p>`;
            j++;
        }
        
        tablaDiv.innerHTML = contenido;
        container.appendChild(tablaDiv);
        i++;
    }
}

// ========================================
// PÁGINA 3 - GENERADOR DE CONTENIDO
// ========================================

/**
 * Genera contenido dinámico basado en los inputs del formulario
 * Cambia el color de fondo y ajusta el color del texto
 */
function generarContenido() {
    const nombre = document.getElementById('nombre').value;
    const telefono = document.getElementById('telefono').value;
    const correo = document.getElementById('correo').value;
    const contraseña = document.getElementById('contraseña').value;
    const color = document.getElementById('color').value;

    const resultadoDiv = document.getElementById('resultado');

    // Validar que al menos un campo esté completo
    if (!nombre && !telefono && !correo && !contraseña) {
        resultadoDiv.innerHTML = '<h3>Tu Información</h3><p style="color: red;">Por favor completa al menos un campo.</p>';
        return;
    }

    // Crear contenido HTML con los datos
    let html = '<h3>Tu Información Generada</h3>';
    
    if (nombre) {
        html += `<div class="resultado-item"><strong>Nombre:</strong> ${Utils.escapeHtml(nombre)}</div>`;
    }
    if (telefono) {
        html += `<div class="resultado-item"><strong>Teléfono:</strong> ${Utils.escapeHtml(telefono)}</div>`;
    }
    if (correo) {
        html += `<div class="resultado-item"><strong>Correo:</strong> ${Utils.escapeHtml(correo)}</div>`;
    }
    if (contraseña) {
        html += `<div class="resultado-item"><strong>Contraseña:</strong> ${'*'.repeat(contraseña.length)}</div>`;
    }

    html += `<div class="resultado-item"><strong>Color Seleccionado:</strong> <span style="display: inline-block; width: 30px; height: 30px; background-color: ${color}; border: 1px solid #ccc; border-radius: 5px;"></span> ${color}</div>`;

    resultadoDiv.innerHTML = html;
    resultadoDiv.style.backgroundColor = color;

    // Ajustar el color del texto según el brillo del color de fondo
    const brightness = Utils.calcularBrillo(color);
    if (brightness < 128) {
        resultadoDiv.style.color = '#ffffff';
        resultadoDiv.querySelector('h3').style.borderBottomColor = '#ffffff';
    } else {
        resultadoDiv.style.color = '#333333';
        resultadoDiv.querySelector('h3').style.borderBottomColor = '#333333';
    }
}

// ========================================
// PÁGINA 4 - FORMULARIO DE REGISTRO
// ========================================

/**
 * Muestra un mensaje de respuesta al enviar el formulario
 */
function mostrarRespuesta(mensaje, tipo) {
    const respuestaDiv = document.getElementById('respuesta');
    if (!respuestaDiv) return;
    
    respuestaDiv.textContent = mensaje;
    respuestaDiv.className = 'respuesta-envio ' + tipo;

    // Ocultar el mensaje después de 5 segundos
    setTimeout(() => {
        respuestaDiv.className = 'respuesta-envio';
    }, 5000);
}

/**
 * Inicializa el formulario de registro local (página 4)
 */
function inicializarFormularioRegistro() {
    const formLocal = document.getElementById('formLocal');
    if (!formLocal) return;

    formLocal.addEventListener('submit', function(e) {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value;
        const correo = document.getElementById('correo').value;
        const telefono = document.getElementById('telefono').value;
        const mensaje = document.getElementById('mensaje').value;

        // Validación básica
        if (!nombre || !correo || !mensaje) {
            mostrarRespuesta('Por favor completa todos los campos requeridos.', 'error');
            return;
        }

        // Validar formato de correo
        const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexCorreo.test(correo)) {
            mostrarRespuesta('Por favor ingresa un correo electrónico válido.', 'error');
            return;
        }

        // Simular envío del formulario
        console.log('Datos del formulario:', {
            nombre: nombre,
            correo: correo,
            telefono: telefono,
            mensaje: mensaje,
            fecha: new Date().toLocaleString('es-ES')
        });

        // Guardar en localStorage
        let registros = JSON.parse(localStorage.getItem('registros')) || [];
        registros.push({
            nombre: nombre,
            correo: correo,
            telefono: telefono,
            mensaje: mensaje,
            fecha: new Date().toLocaleString('es-ES')
        });
        localStorage.setItem('registros', JSON.stringify(registros));

        mostrarRespuesta('¡Registro completado exitosamente! Gracias por registrarte.', 'success');
        
        // Limpiar formulario
        formLocal.reset();

        // Mostrar datos guardados en la consola
        console.log('Registros totales:', registros);
    });
}

// ========================================
// INICIALIZACIÓN GENERAL
// ========================================

/**
 * Inicialización cuando el documento carga
 */
document.addEventListener('DOMContentLoaded', function() {
    // Suavizar navegación entre secciones
    document.querySelectorAll('a[href^="#"]').forEach(enlace => {
        enlace.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Añadir clase activa a navegación
    const enlacesNav = document.querySelectorAll('.nav-menu a');
    enlacesNav.forEach(enlace => {
        if (enlace.href === window.location.href) {
            enlace.classList.add('active');
        }
    });

    // Inicializar funciones específicas de cada página
    // Página 2 - Tablas
    if (document.getElementById('tablasContainer')) {
        generarTablas();
    }

    // Página 3 - Generador de contenido
    const colorInput = document.getElementById('color');
    if (colorInput) {
        colorInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                generarContenido();
            }
        });
    }

    // Página 4 - Formulario
    if (document.getElementById('formLocal')) {
        inicializarFormularioRegistro();
    }
});

/**
 * Función para cargar contenido dinámico
 * @param {string} url - URL a cargar
 * @param {string} elementoId - ID del elemento donde cargar
 */
function cargarContenido(url, elementoId) {
    const elemento = document.getElementById(elementoId);
    if (!elemento) return;

    fetch(url)
        .then(response => response.text())
        .then(data => {
            elemento.innerHTML = data;
        })
        .catch(error => {
            console.error('Error cargando contenido:', error);
            Utils.mostrarNotificacion('Error al cargar el contenido', 'error');
        });
}

// Exportar Utils si se usa como módulo
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Utils;
}
