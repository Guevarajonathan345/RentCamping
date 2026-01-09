function fnGetClientes() {
    fetch("http://localhost:5000/api/listadoClientes", {
        mode: 'cors'
    }).then((response) => {
        if (response.ok) {
            return response.json()
        }
    }).then((listadoClientes) => {
        listadoClientes.forEach((cliente) => {
            let slcCliente = document.getElementById("slcCliente");
            let opt = document.createElement("option");
            opt.appendChild(document.createTextNode(cliente.nombre + " " + cliente.apellido));
            opt.value = cliente.id_cliente;
            slcCliente.appendChild(opt);
        })
    })
}


function fnGetMetodosPago() {
    fetch("http://localhost:5000/api/listadoModosPago", {
        mode: 'cors'
    }).then((response) => {
        if (response.ok) {
            return response.json()
        }
    }).then((listadoModosPago) => {
        listadoModosPago.forEach((modoPago) => {
            let slcModoPago = document.getElementById("slcModoPago");
            let opt = document.createElement("option");
            opt.appendChild(document.createTextNode(modoPago.nombre));
            opt.value = modoPago.num_pago;
            slcModoPago.appendChild(opt);
        })
    })
}

function fnGetProductos() {
    fetch("http://localhost:5000/api/listadoProductos", {
        mode: 'cors'
    }).then((response) => {
        if (response.ok) {
            return response.json()
        }
    }).then((listadoProductos) => {
        listadoProductos.forEach((producto) => {
            let slcProducto = document.getElementById("slcProducto");
            let opt = document.createElement("option");
            opt.appendChild(document.createTextNode(producto.nombre));
            opt.value = producto.id_producto;
            slcProducto.appendChild(opt);
        })
    })
}


function fnGetDetalles() {
    const miTablaDetalles = document.getElementById("tblDetallesVenta");
    fetch('http://localhost:5000/api/detalleVenta', {
            mode: 'cors'
        })
        .then((response) => {
            console.log("Respuesta pura de la API");
            console.log(response);
            if (response.ok) {
                return response.json()
            }
        })
        .then((ListadoDetallesVenta) => {
            console.log("Datos de Detalles");
            console.log(ListadoDetallesVenta);

            ListadoDetallesVenta.forEach(detalle => {
                console.log(detalle);
                const fila = document.createElement("tr");
                fila.setAttribute("id", detalle.num_detalle);

                const colProducto = document.createElement("td");
                colProducto.innerHTML = detalle.nombre;

                const colCantidad = document.createElement("td");
                colCantidad.innerHTML = detalle.cantidad;

                const colPrecio = document.createElement("td");
                colPrecio.innerHTML = detalle.precio;

                const colTotal = document.createElement("td");
                colTotal.innerHTML = detalle.precio * detalle.cantidad

                fila.appendChild(colProducto);
                fila.appendChild(colCantidad);
                fila.appendChild(colPrecio);
                fila.appendChild(colTotal);

                miTablaDetalles.appendChild(fila);

            });
        });
}

fnGetClientes();
fnGetMetodosPago();
fnGetProductos();
limpiarTB();
fnGetDetalles();


function fnPostDetallesFactura() {

    const cliente = document.getElementById("slcCliente");
    const numFactura = document.getElementById("txtFactura");
    const fecha = document.getElementById("txtFecha");
    const metodoPago = document.getElementById("slcModoPago");

    const datosEnviar = {
        id_cliente: cliente.value,
        num_factura: numFactura.value,
        fecha: fecha.value,
        num_pago: metodoPago.value,
    }
    fetch('http://localhost:5000/api/guardarDetalleFactura', {
            method: "POST",
            headers: {
                'Accept': 'application/json',
                'Content-type': 'application/json'
            },
            body: JSON.stringify(datosEnviar)

        })
        .then(function(response) {
            if (response.ok) {
                alert("¡Encabezado almacenada con éxito!");
                fnGetDetalles();
                limpiarTB();

            } else {
                alert("¡Error al guardar el encabezado!");
            }

        });
}

function limpiarTB() {
    $('#tblVenta > tbody').empty();
    $.each(data, function(i, item) {
        var rows = "<tr>" +
            "<td id='Producto'>" + item.Producto + "</td>" +
            "<td id='Cantidad'>" + item.Cantidad + "</td>" +
            "<td id='Precio'>" + item.Precio + "</td>" +
            "<td id='Total'>" + item.Total + "</td>" +
            "</tr>";
        $('#tblVenta > tbody').append(rows);
    });
}

function fnPostDetallesVenta() {

    const producto = document.getElementById("slcProducto");
    const numFactura = document.getElementById("txtFactura");
    const cantidad = document.getElementById("txtCantidad");

    const datosEnviar = {
        id_factura: numFactura.value,
        id_producto: producto.value,
        cantidad: cantidad.value,
    }
    fetch('http://localhost:5000/api/guardarDetalleVenta', {
            method: "POST",
            headers: {
                'Accept': 'application/json',
                'Content-type': 'application/json'
            },

            body: JSON.stringify(datosEnviar)

        })
        .then(function(response) {
            if (response.ok) {
                alert("¡Venta almacenada con éxito!");
                fnGetDetalles();
                limpiarTB();

            } else {
                alert("¡Error al guardar la venta!");
            }
        });
}

function limpiarTB() {
    $('#tblVenta > tbody').empty();
    $.each(data, function(i, item) {
        var rows = "<tr>" +
            "<td id='Producto'>" + item.Producto + "</td>" +
            "<td id='Cantidad'>" + item.Cantidad + "</td>" +
            "<td id='Precio'>" + item.Precio + "</td>" +
            "<td id='Total'>" + item.Total + "</td>" +
            "</tr>";
        $('#tblVenta > tbody').append(rows);
    });
}