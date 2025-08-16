
var unCliente = () => {
    var clienteid = document.getElementById("ClientesModelId").value;
    //fetch("/api/ProductosApi/"+ clienteid)

    /*fetch(`/api/ClientesApi/${clienteid}`)
        .then(
            uncliente => {
                if (!uncliente.ok) {
                    alert("Error al obtener el cliente")
                }
                return uncliente.json();
            })
        .then(datos => {
            console.log(datos)
            document.getElementById("Correo").value = datos.email;
            document.getElementById("Cedula_RUC").value = datos.cedula_RUC;
            document.getElementById("Telefono").value = datos.telefono;
            document.getElementById("Direccion").value = datos.direccion;
        }).catch(
            error => {
                alert("Ocucion un error:", error)
            }
        )*/

    $.get(`/api/ClientesApi/${clienteid}`, (uncliente) => {
        document.getElementById("Correo").value = uncliente.email;
        document.getElementById("Cedula_RUC").value = uncliente.cedula_RUC;
        document.getElementById("Telefono").value = uncliente.telefono;
        document.getElementById("Direccion").value = uncliente.direccion;
    })
}

var Lista_Productos = () => {
    $.get(`/api/ProductosApi`, async (listaproductos) => {
        html = "";
        $.each(listaproductos, (index, producto) => {
            html += `<tr>
                <td> ${producto.nombre} </td>
                <td> ${producto.precio} </td>
                <td> <input type='number' min="1" value="0" id="qty_${producto.id}"/> </td>
                <td> <button type="button"
                data-id="${producto.id}"
                data-nombre="${producto.nombre}"
                data-precio="${producto.precio}"
                onclick="cargarproducto(this)"
                class="btn-success">+</button> </td>
            `;
        })
        await $("#Lista_prodcutos").html(html)
    })
}

var cargarproducto = (producto) => {
    const id = producto.dataset.id
    const nombre = producto.dataset.nombre
    const precio = parseFloat(producto.dataset.precio)
    const cantidad = document.getElementById(`qty_${id}`).value


    //const tabla = document.getElementById("productosTable")
    // const tbody = tabla.querySelector('tbody')
    // const btnAdd = document.getElementById("btnAgregarFila")
    //const subTotal = document.getElementById("Sub_total")


    // Obtener un cliente (Detalle)
    var unCliente = (clienteid) => {
        $.get(`/api/ClientesApi/${clienteid}`, (uncliente) => {
            // Aquí puedes poblar inputs o mostrar en modal
            document.getElementById("Correo").value = uncliente.email;
            document.getElementById("Cedula_RUC").value = uncliente.cedula_RUC;
            document.getElementById("Telefono").value = uncliente.telefono;
            document.getElementById("Direccion").value = uncliente.direccion;
        }).fail(() => {
            alert("Error al obtener el cliente.");
        });
    };

    // Crear cliente
    var crearCliente = () => {
        var cliente = {
            nombres: $("#Nombres").val(),
            email: $("#Correo").val(),
            telefono: $("#Telefono").val(),
            direccion: $("#Direccion").val(),
            cedula_RUC: $("#Cedula_RUC").val(),
            isDelete: false
        };

        $.ajax({
            url: "/api/ClientesApi",
            type: "POST",
            contentType: "application/json",
            data: JSON.stringify(cliente),
            success: () => {
                alert("Cliente creado con éxito");
                window.location.href = "/Clientes/Index";
            },
            error: () => {
                alert("Error al crear el cliente.");
            }
        });
    };

    // Editar cliente
    var editarCliente = (id) => {
        var cliente = {
            id: id,
            nombres: $("#Nombres").val(),
            email: $("#Correo").val(),
            telefono: $("#Telefono").val(),
            direccion: $("#Direccion").val(),
            cedula_RUC: $("#Cedula_RUC").val(),
            isDelete: false
        };

        $.ajax({
            url: `/api/ClientesApi/${id}`,
            type: "PUT",
            contentType: "application/json",
            data: JSON.stringify(cliente),
            success: () => {
                alert("Cliente actualizado correctamente");
                window.location.href = "/Clientes/Index";
            },
            error: () => {
                alert("Error al actualizar el cliente.");
            }
        });
    };

    // Eliminar cliente
    var eliminarCliente = (id) => {
        if (confirm("¿Está seguro de eliminar este cliente?")) {
            $.ajax({
                url: `/api/ClientesApi/${id}`,
                type: "DELETE",
                success: () => {
                    alert("Cliente eliminado");
                    location.reload();
                },
                error: () => {
                    alert("Error al eliminar el cliente.");
                }
            });
        }
    };



}