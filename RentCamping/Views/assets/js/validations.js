const form = document.getElementById('formulario');
const inputs = document.querySelectorAll('#formulario input');
const form2 = document.getElementById('formulario2');
const inputs2 = document.querySelectorAll('#formulario2 input');

const expressions = {
    fecha: /^(0?[1-9]|[12][0-9]|3[01])[\/\-](0?[1-9]|1[012])[\/\-]\d{4}$/,
    cantidad: /^[0-9]*[0-9]$/,
    factura: /^[0-9]*[0-9]$/
}

//FORM1
const validationForm = (e) => {
    switch (e.target.name) {
        case "factura":
            if (expressions.factura.test(e.target.value)) {
                document.getElementById('grupo__factura').classList.remove('formulario__grupo-incorrecto');
                document.getElementById('grupo__factura').classList.add('formulario__grupo-correcto');
                document.querySelector('#grupo__factura .formulario__validacion-estado').classList.remove('fa-times-circle');
                document.querySelector('#grupo__factura .formulario__validacion-estado').classList.add('fa-check-circle');
                document.querySelector('#grupo__factura .formulario__input-error').classList.remove('formulario__input-error-activo');
            } else {
                document.getElementById('grupo__factura').classList.add('formulario__grupo-incorrecto');
                document.getElementById('grupo__factura').classList.remove('formulario__grupo-correcto');
                document.querySelector('#grupo__factura .formulario__validacion-estado').classList.add('fa-times-circle');
                document.querySelector('#grupo__factura .formulario__validacion-estado').classList.remove('fa-check-circle');
                document.querySelector('#grupo__factura .formulario__input-error').classList.add('formulario__input-error-activo');
            }

            break;
        case "fecha":
            if (validarFechaActual(e.target.value)) {
                if (expressions.fecha.test(e.target.value)) {
                    document.getElementById('grupo__fecha').classList.remove('formulario__grupo-incorrecto');
                    document.getElementById('grupo__fecha').classList.add('formulario__grupo-correcto');
                    document.querySelector('#grupo__fecha .formulario__validacion-estado').classList.remove('fa-times-circle');
                    document.querySelector('#grupo__fecha .formulario__validacion-estado').classList.add('fa-check-circle');
                    document.querySelector('#grupo__fecha .formulario__input-error').classList.remove('formulario__input-error-activo');
                } else {
                    document.getElementById('grupo__fecha').classList.add('formulario__grupo-incorrecto');
                    document.getElementById('grupo__fecha').classList.remove('formulario__grupo-correcto');
                    document.querySelector('#grupo__fecha .formulario__validacion-estado').classList.add('fa-times-circle');
                    document.querySelector('#grupo__fecha .formulario__validacion-estado').classList.remove('fa-check-circle');
                    document.querySelector('#grupo__fecha .formulario__input-error').classList.add('formulario__input-error-activo');
                }
            }
            break;

        case "cantidad":
            if (expressions.cantidad.test(e.target.value)) {
                document.getElementById('grupo__cantidad').classList.remove('formulario__grupo-incorrecto');
                document.getElementById('grupo__cantidad').classList.add('formulario__grupo-correcto');
                document.querySelector('#grupo__cantidad .formulario__validacion-estado').classList.remove('fa-times-circle');
                document.querySelector('#grupo__cantidad .formulario__validacion-estado').classList.add('fa-check-circle');
                document.querySelector('#grupo__cantidad .formulario__input-error').classList.remove('formulario__input-error-activo');
            } else {
                document.getElementById('grupo__cantidad').classList.add('formulario__grupo-incorrecto');
                document.getElementById('grupo__cantidad').classList.remove('formulario__grupo-correcto');
                document.querySelector('#grupo__cantidad .formulario__validacion-estado').classList.add('fa-times-circle');
                document.querySelector('#grupo__cantidad .formulario__validacion-estado').classList.remove('fa-check-circle');
                document.querySelector('#grupo__cantidad .formulario__input-error').classList.add('formulario__input-error-activo');
            }
            break;
    }
}

inputs.forEach((input) => {
    input.addEventListener('keyup', validationForm);
    input.addEventListener('blur', validationForm);
});

form.addEventListener('button', (e) => {
    e.preventDefault();
});

//FORM2
const validationForm2 = (e) => {
    switch (e.target.name) {
        case "cantidad":
            if (expressions.cantidad.test(e.target.value)) {
                document.getElementById('grupo__cantidad').classList.remove('formulario__grupo-incorrecto');
                document.getElementById('grupo__cantidad').classList.add('formulario__grupo-correcto');
                document.querySelector('#grupo__cantidad .formulario__validacion-estado').classList.remove('fa-times-circle');
                document.querySelector('#grupo__cantidad .formulario__validacion-estado').classList.add('fa-check-circle');
                document.querySelector('#grupo__cantidad .formulario__input-error').classList.remove('formulario__input-error-activo');
            } else {
                document.getElementById('grupo__cantidad').classList.add('formulario__grupo-incorrecto');
                document.getElementById('grupo__cantidad').classList.remove('formulario__grupo-correcto');
                document.querySelector('#grupo__cantidad .formulario__validacion-estado').classList.add('fa-times-circle');
                document.querySelector('#grupo__cantidad .formulario__validacion-estado').classList.remove('fa-check-circle');
                document.querySelector('#grupo__cantidad .formulario__input-error').classList.add('formulario__input-error-activo');
            }
            break;
    }
}
inputs2.forEach((input2) => {
    input2.addEventListener('keyup', validationForm2);
    input2.addEventListener('blur', validationForm2);
});

form2.addEventListener('button', (e) => {
    e.preventDefault();
});

//ALERTS


//FECHA VALIDACIÓN

jQuery(function($) {
    $("#txtFecha").mask("99-99-9999");
});

function validarFechaActual(date) {
    var x = new Date();
    var fecha = date.split("-");
    x.setFullYear(fecha[2], fecha[1] - 1, fecha[0]);
    var today = new Date();

    if (x > today)
        return false;
    else
        return true;
}