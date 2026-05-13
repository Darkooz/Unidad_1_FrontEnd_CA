// js/register.js
document.getElementById('registerForm').addEventListener('submit', async function(e) {
    e.preventDefault(); 
    
    // 1. Capturar elementos y valores
    const nombreInput = document.getElementById('nombre');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmInput = document.getElementById('confirmPassword'); // Asegúrate que este ID esté en tu HTML
    const statusBox = document.getElementById('mensajeStatus');

    const nombre = nombreInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    const confirmPassword = confirmInput.value;

    // Limpiar estilos y mensajes previos (UX clave para la rúbrica)
    statusBox.style.display = 'none';
    [nombreInput, emailInput, passwordInput, confirmInput].forEach(input => {
        if(input) input.style.border = ''; 
    });

    // 2. Validaciones obligatorias de la rúbrica
    if (!email || !password || !nombre) {
        showError("Todos los campos son obligatorios", [nombreInput, emailInput, passwordInput]);
        return;
    }

    if (password.length < 8) {
        showError("La contraseña debe tener al menos 8 caracteres", [passwordInput]); //
        return;
    }

    if (password !== confirmPassword) {
        showError("Las contraseñas no coinciden", [passwordInput, confirmInput]); //
        return;
    }

    try {
        // 3. Petición a la API usando fetch()
        const response = await fetch('http://localhost:3000/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                full_name: nombre,
                email: email,
                password: password,
                role: "user" // Rol por defecto según requerimientos
            })
        });

        const result = await response.json();

        if (response.ok) {
            // Éxito: Feedback visual positivo
            statusBox.style.backgroundColor = '#eaffea';
            statusBox.style.color = '#27ae60';
            statusBox.style.border = '1px solid #27ae60';
            statusBox.textContent = "¡Cuenta creada con éxito! Redirigiendo...";
            statusBox.style.display = 'block';

            setTimeout(() => {
                window.location.href = 'index.html'; // Redirección tras éxito
            }, 2000);
        } else {
            showError(result.message || "Error al registrar usuario");
        }
    } catch (error) {
        showError("Error de conexión. Asegúrate de que el backend esté encendido."); //
    }

    // Función auxiliar para manejar errores visuales (Puntos de UI/UX)
    function showError(mensaje, inputs = []) {
        statusBox.textContent = mensaje;
        statusBox.style.display = 'block';
        statusBox.style.backgroundColor = '#ffeaea';
        statusBox.style.color = '#d63031';
        statusBox.style.border = '1px solid #d63031';
        
        inputs.forEach(input => {
            if(input) input.style.border = '2px solid red'; // Borde rojo obligatorio
        });
    }
});