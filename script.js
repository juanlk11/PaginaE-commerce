// 1. BASE DE DATOS
const inventarioLifeFit = [
    {
        id: "001", // Campo clave para identificar productos N(3)
        nombre: "Galletas de Avena y Miel", // Nombre del producto AN(30)
        categoria: "Snack", // Campo clave para discriminar entre productos AN(10)
        precio: 1250.00, // Precio del producto N(6,2)
        peso: "150g", // Peso del producto AN(10)
        emoji: "🍪", // Emoji representativo del producto AN(5)
        imagen: "imagenes/galleta.jpeg", // Imagen representativa del producto AN(100)
        descripcion: "Crujientes galletas horneadas con avena integral y miel orgánica. Como se ve en la imagen, bañadas con miel natural.", // Descripción del producto AN(200)
        caracteristicas: ["Alto en fibra dietética", "Aporte rápido de carbohidratos complejos"] // Características del producto AN(100)
    },
    {
        id: "002", 
        nombre: "Pudín de Semillas de Chía", 
        categoria: "Postre", 
        precio: 1800.00,
        peso: "200g", 
        emoji: "🍮",
        imagen: "imagenes/pudin.jpeg",
        descripcion: "Postre cremoso a base de leche de almendras y semillas de chía.",
        caracteristicas: ["Rico en Omega 3 vegetal", "Apto para veganos"]
    },
    {
        id: "003", 
        nombre: "Granola Artesanal Mix Frutos", 
        categoria: "No Perecedero", 
        precio: 2500.00,
        peso: "200g", 
        emoji: "🥣", 
        imagen: "imagenes/granola.jpeg",
        descripcion: "Mezcla crocante de copos de maíz, almendras, nueces y pasas de uva.",
        caracteristicas: ["Alto contenido en proteínas vegetales", "Grasas saludables"]
    },
    {
        id: "004", 
        nombre: "Chips de Manzana Deshidratada", 
        categoria: "Snack", 
        precio: 950.00,
        peso: "100g", 
        emoji: "🍎",
        imagen: "imagenes/chips.jpeg",
        descripcion: "Finas láminas de manzana roja deshidratadas al horno, sin azúcar añadida.",
        caracteristicas: ["100% fruta natural", "Libre de gluten"]
    },
    {
        id: "005", 
        nombre: "Harina Integral Orgánica", 
        categoria: "No Perecedero", 
        precio: 1100.00,
        peso: "500g", 
        emoji: "🌾",
        imagen: "imagenes/harina.jpeg",
        descripcion: "Harina 100% integral molida a piedra. Ideal para preparar tus propios panificados saludables.",
        caracteristicas: ["Conservación del germen de trigo", "Alta en fibra y vitaminas del complejo B"]
    },
    {
        id: "006", 
        nombre: "Cacao Amargo en Polvo", 
        categoria: "No Perecedero", 
        precio: 3200.00,
        peso: "100g", 
        emoji: "🍫",
        imagen: "imagenes/cacao.jpeg",
        descripcion: "Cacao puro alcalinizado, sin azúcar añadida. Perfecto para licuados o repostería fit.",
        caracteristicas: ["Alto poder antioxidante", "100% Cacao", "Apto dieta Keto"]
    },
    {
        id: "007", 
        nombre: "Avena Tradicional en Hojuelas", 
        categoria: "No Perecedero", 
        precio: 1400.00,
        peso: "500g", 
        emoji: "🌾",
        imagen: "imagenes/avena.jpeg",
        descripcion: "Avena de grano entero en hojuelas grandes. Excelente fuente de energía sostenida para el desayuno.",
        caracteristicas: ["Ayuda a regular el colesterol", "Sensación de saciedad prolongada", "Sin conservantes"]
    }
];

let carrito = {};


function cambiarPestana(idPestana) {
    // Ocultar todas las pestañas
    const pestanas = document.querySelectorAll('.pestana');
    pestanas.forEach(p => p.classList.remove('activa'));

    // Quitar la clase 'activo' de todos los botones
    const botones = document.querySelectorAll('.btn-nav');
    botones.forEach(b => b.classList.remove('activo'));

    // Mostrar la pestaña solicitada y activar su botón
    document.getElementById(idPestana).classList.add('activa');
    event.currentTarget.classList.add('activo');
}

// FUNCIÓN ACTUALIZADA: Renderizar el catálogo completo Y los destacados
function renderizarCatalogo() {
    const contenedorCatalogo = document.getElementById('contenedorCatalogo');
    const contenedorDestacados = document.getElementById('contenedorDestacados');
    
    // Vaciamos por si acaso
    contenedorCatalogo.innerHTML = '';
    contenedorDestacados.innerHTML = '';

    // Definimos qué IDs queremos mostrar en el inicio
    const idsDestacados = ["006", "002", "005"]; // Cacao, Pudin, Harina

    inventarioLifeFit.forEach(producto => {
        // Creamos la tarjeta (el código que ya conoces)
        const tarjeta = document.createElement('article');
        tarjeta.className = 'tarjeta-producto';
        tarjeta.onclick = () => abrirModalProducto(producto.id);

        let visualMedia = producto.imagen 
            ? `<img src="${producto.imagen}" alt="${producto.nombre}" class="tarjeta-producto__img">` 
            : producto.emoji;

        tarjeta.innerHTML = `
            <div class="tarjeta-producto__imagen-contenedor">${visualMedia}</div>
            <div class="tarjeta-producto__cuerpo">
                <span class="tarjeta-producto__categoria">${producto.categoria}</span>
                <h3 class="tarjeta-producto__titulo">${producto.nombre}</h3>
                <p style="color: gray; font-size: 14px; margin: 0 0 10px 0;">⚖️ Contenido: ${producto.peso}</p>
                <p class="tarjeta-producto__precio">$${producto.precio.toFixed(2)}</p>
                <button class="tarjeta-producto__boton" onclick="event.stopPropagation(); agregarAlCarrito('${producto.id}')">
                    Agregar al Carrito
                </button>
            </div>
        `;

        // Añadimos al catálogo completo
        contenedorCatalogo.appendChild(tarjeta);

        // Si el producto es uno de los destacados, clonamos la tarjeta para el Inicio
        if (idsDestacados.includes(producto.id)) {
            contenedorDestacados.appendChild(tarjeta.cloneNode(true));
        }
    });
}

// 3. LÓGICAS DEL CARRITO
function agregarAlCarrito(idProducto) {
    const productoBD = inventarioLifeFit.find(p => p.id === idProducto);
    if (productoBD) {
        if (carrito[idProducto]) {
            carrito[idProducto].cantidad++;
        } else {
            carrito[idProducto] = { producto: productoBD, cantidad: 1 };
        }
        actualizarResumenHeader();
        if (document.getElementById('modalCarrito').style.display === 'flex') {
            dibujarTablaCarrito();
        }
    }
}

function restarDelCarrito(idProducto) {
    if (carrito[idProducto]) {
        if (carrito[idProducto].cantidad > 1) {
            carrito[idProducto].cantidad--;
        } else {
            delete carrito[idProducto];
        }
        actualizarResumenHeader();
        dibujarTablaCarrito();
    }
}

function actualizarResumenHeader() {
    let cantidadTotalItems = 0;
    let montoTotal = 0;
    for (let id in carrito) {
        let item = carrito[id];
        cantidadTotalItems += item.cantidad;
        montoTotal += (item.producto.precio * item.cantidad);
    }
    document.getElementById('contadorCarrito').innerText = cantidadTotalItems;
    document.getElementById('totalResumen').innerText = montoTotal.toFixed(2);
}

// 4. INTERFAZ DEL CARRITO
function abrirModalCarrito() {
    dibujarTablaCarrito();
    document.getElementById('modalCarrito').style.display = 'flex';
}

function dibujarTablaCarrito() {
    const contenedorLista = document.getElementById('contenedorListaCarrito');
    
    if (Object.keys(carrito).length === 0) {
        contenedorLista.innerHTML = '<div class="carrito-vacio">Tu carrito está vacío. ¡Agrega algunos productos saludables!</div>';
        document.getElementById('totalFinalModal').innerText = "0.00";
    } else {
        let htmlTabla = `
            <table class="tabla-carrito">
                <thead>
                    <tr>
                        <th>Producto</th>
                        <th class="celda-numerica">Precio Unit.</th>
                        <th class="celda-numerica">Cantidad</th>
                        <th class="celda-subtotal">Subtotal</th>
                    </tr>
                </thead>
                <tbody>
        `;

        let montoTotal = 0;

        for (let id in carrito) {
            let item = carrito[id];
            let subtotal = item.producto.precio * item.cantidad;
            montoTotal += subtotal;

            let miniMedia = item.producto.imagen 
                ? `<img src="${item.producto.imagen}" class="miniatura-carrito">` 
                : `<div class="miniatura-carrito">${item.producto.emoji}</div>`;

            // También agregamos el peso visualmente en la fila del carrito
            htmlTabla += `
                <tr>
                    <td class="celda-producto">
                        ${miniMedia}
                        <div style="display: flex; flex-direction: column;">
                            <span>${item.producto.nombre}</span>
                            <span style="font-size: 12px; color: gray; font-weight: normal;">${item.producto.peso}</span>
                        </div>
                    </td>
                    <td class="celda-numerica">$${item.producto.precio.toFixed(2)}</td>
                    <td class="celda-numerica">
                        <div class="controles-cantidad">
                            <button class="btn-cantidad" onclick="restarDelCarrito('${id}')">-</button>
                            <span>${item.cantidad}</span>
                            <button class="btn-cantidad" onclick="agregarAlCarrito('${id}')">+</button>
                        </div>
                    </td>
                    <td class="celda-subtotal">$${subtotal.toFixed(2)}</td>
                </tr>
            `;
        }

        htmlTabla += `</tbody></table>`;
        contenedorLista.innerHTML = htmlTabla;
        document.getElementById('totalFinalModal').innerText = montoTotal.toFixed(2);
    }
}

// 5. INTERFAZ DEL PRODUCTO INDIVIDUAL
function abrirModalProducto(idProducto) {
    const p = inventarioLifeFit.find(prod => prod.id === idProducto);
    if (p) {
        let modalMedia = p.imagen 
            ? `<img src="${p.imagen}" alt="${p.nombre}" style="width:100%; height:100%; object-fit:cover;">` 
            : p.emoji;
        
        document.getElementById('modalImagenContainer').innerHTML = modalMedia;
        document.getElementById('modalCategoria').innerText = p.categoria;
        document.getElementById('modalTitulo').innerText = p.nombre;
        
        // Enviamos el dato del peso al HTML
        document.getElementById('modalPeso').innerText = `⚖️ Contenido: ${p.peso}`;
        
        document.getElementById('modalPrecio').innerText = `$${p.precio.toFixed(2)}`;
        document.getElementById('modalDescripcion').innerText = p.descripcion;
        
        const listaCaract = document.getElementById('modalCaracteristicas');
        listaCaract.innerHTML = '';
        p.caracteristicas.forEach(c => {
            let li = document.createElement('li'); li.innerText = c; listaCaract.appendChild(li);
        });

        document.getElementById('btnModalAgregar').onclick = () => { agregarAlCarrito(p.id); cerrarModales(); };
        document.getElementById('modalProducto').style.display = 'flex';
    }
}

// 6. UTILIDADES
function cerrarModales() {
    document.getElementById('modalProducto').style.display = 'none';
    document.getElementById('modalCarrito').style.display = 'none';
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        cerrarModales();
    }
}

window.onload = renderizarCatalogo;