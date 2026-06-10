async function registrar() {
  const nombre   = document.getElementById("nombre").value.trim();
  const usuario  = document.getElementById("usuario").value.trim();
  const correo   = document.getElementById("correo").value.trim();
  const password = document.getElementById("password").value;
  const password2= document.getElementById("password2").value;
  const mensaje  = document.getElementById("mensaje");

  // validaciones en el navegador
  if (!nombre || !usuario || !correo || !password || !password2) {
    mensaje.innerHTML = "❌ Por favor llena todos los campos";
    mensaje.style.color = "red";
    return;
  }

  if (password !== password2) {
    mensaje.innerHTML = "❌ Las contraseñas no coinciden";
    mensaje.style.color = "red";
    return;
  }

  if (password.length < 6) {
    mensaje.innerHTML = "❌ La contraseña debe tener al menos 6 caracteres";
    mensaje.style.color = "red";
    return;
  }

  // mandar los datos al servidor
  try {
    const respuesta = await fetch("http://localhost:3000/registro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, usuario, correo, password })
    });

    const data = await respuesta.json();

    if (respuesta.ok) {
      mensaje.innerHTML = "✅ " + data.mensaje;
      mensaje.style.color = "green";
      // redirige al login después de 2 segundos
      setTimeout(() => {
        window.location.href = "loguin.html";
      }, 2000);
    } else {
      mensaje.innerHTML = "❌ " + data.error;
      mensaje.style.color = "red";
    }

  } catch (e) {
    mensaje.innerHTML = "❌ No se pudo conectar con el servidor";
    mensaje.style.color = "red";
  }
}
