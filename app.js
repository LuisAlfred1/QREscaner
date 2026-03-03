const nombreInput = document.getElementById("nombre");
const textoInput = document.getElementById("texto");
const btnGenerar = document.getElementById("btn-generar");
const canvas = document.getElementById("qrcode");
const btnDescargar = document.getElementById("btn-descargar");

function validarCampos() {
  const nombreValido = nombreInput.value.trim() !== "";
  const textoValido = textoInput.value.trim() !== "";
  btnGenerar.disabled = !(nombreValido && textoValido);
}

nombreInput.addEventListener("input", validarCampos);
textoInput.addEventListener("input", validarCampos);

function generarQR() {
  const texto = textoInput.value.trim();
  const color = document.querySelector('input[name="color"]:checked').value;
  if (!texto) return;

  QRCode.toCanvas(
    canvas,
    texto,
    {
      color: {
        dark: color,
        light: "#ffffff",
      },
      width: 200,
      margin: 2,
    },
    function (error) {
      if (error) console.error(error);
      else {
        btnDescargar.disabled = false;
      }
    },
  );
}

function descargarQR() {
  const enlace = document.createElement("a");
  const nombreQR = nombreInput.value.trim() || "CodigoQR";

  enlace.href = canvas.toDataURL("image/png");
  enlace.download = `${nombreQR}.png`;
  enlace.click();
}

function reiniciarFormulario() {
  nombreInput.value = "";
  textoInput.value = "";
  document.querySelector('input[name="color"][value = "#000000"]').checked;

  const contexto = canvas.getContext("2d");
  contexto.clearRect(0, 0, canvas.width, canvas.height);

  btnGenerar.disabled = true;
  btnDescargar.disabled = true;
  nombreInput.focus();
}
