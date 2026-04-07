document.addEventListener('DOMContentLoaded', function () {

    const campoFormulario = document.querySelector('form')
    const campoNome = document.querySelector('input')
    const textoErro = document.querySelector('.textError')

    // Formulario não será enviado, se a restrição não for atendida.

    campoNome.addEventListener('input', function (evento) {
        const cumprimento = campoNome.value.length

        if (cumprimento > 20) {
            campoNome.style.borderColor = "red"
            campoNome.style.borderStyle = "solid"
            campoNome.style.borderWidth = "4px"

            textoErro.innerHTML = "Mais de 20 caracteres!"
        } else if (cumprimento < 3) {
            campoNome.style.borderColor = "red"
            campoNome.style.borderStyle = "solid"
            campoNome.style.borderWidth = "4px"
            textoErro.innerHTML = "Menos de 3 caracteres!"
        } else {
            campoNome.style.borderColor = "green"
            campoNome.style.borderStyle = "solid"
            campoNome.style.borderWidth = "4px"
            textoErro.innerHTML = ""
        }
    })

    campoFormulario.addEventListener('submit', function (event) {
        event.preventDefault()

        if (campoNome.value.length > 20) {
            textoErro.innerHTML = "Corrija o campo antes de enviar"
            event.preventDefault()
        } else if (campoNome.value.length < 3) {
            textoErro.innerHTML = "Corrija o campo antes de enviar"

        } else {
            campoNome.value = ""
            textoErro.innerHTML = "Enviado!"
        }
    })
})