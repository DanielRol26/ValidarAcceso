
const usuario = "daniel";
const contraseña = "1234";
const intentosMaximos = 3;

const validarAcceso = () => {
  alert(`Credenciales de acceso:\n\nUsuario:    ${usuario}\nContraseña: ${contraseña}`);
  let intentos = 0;
  let accesoPermitido = false;


  while (intentos < intentosMaximos) {

    intentos++;

    const usuarioIngresado    = prompt("Ingrese su usuario:");
    const contraseñaIngresada = prompt("Ingrese su contraseña:");

    if (usuarioIngresado === usuario && contraseñaIngresada === contraseña) {

      accesoPermitido = true;
      break;

    } else {

      const intentosRestantes = intentosMaximos - intentos;

      if (intentosRestantes > 0) {
        console.log(`Datos incorrectos. Intento ${intentos} de ${intentosMaximos}. Le quedan ${intentosRestantes} intento(s).`);
      }
    }
  }

  if (accesoPermitido) {
    console.log("¡Bienvenido al sistema!");
  } else {
    console.log("Usuario bloqueado. Ha superado el número de intentos.");
  }

};

export default validarAcceso;