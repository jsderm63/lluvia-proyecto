async function login() {
    const user     = document.getElementById("username").value.trim();
    const pass     = document.getElementById("password").value;
    const mensaje  = document.getElementById("error-message");

    // validar que no estén vacíos
    if (!user || !pass) {
        mensaje.innerHTML = "❌ Por favor llena todos los campos";
        mensaje.style.color = "red";
        return;
    }

    // mandar los datos al servidor
    try {
        const respuesta = await fetch("http://localhost:3000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ usuario: user, password: pass })
        });

        const data = await respuesta.json();

        if (respuesta.ok) {
            mensaje.innerHTML = "✅ " + data.mensaje;
            mensaje.style.color = "green";
            // guardar el nombre del usuario para usarlo en la página
            localStorage.setItem("usuario", data.nombre);
            // redirige a la página principal después de 1 segundo
            setTimeout(() => {
                window.location.href = "lluvia.index.html";
            }, 1000);
        } else {
            mensaje.innerHTML = "❌ " + data.error;
            mensaje.style.color = "red";
        }

    } catch (e) {
        mensaje.innerHTML = "❌ No se pudo conectar con el servidor";
        mensaje.style.color = "red";
    }
}
