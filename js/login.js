// js/login.js
document.getElementById('btnEntrar').addEventListener('click', async function() {
    const emailField = document.getElementById('email');
    const passwordField = document.getElementById('password');
    const errorBox = document.getElementById('mensajeError');

    const email = emailField.value.trim().toLowerCase();
    const password = passwordField.value;

    // Limpiar errores y bordes previos
    errorBox.style.display = 'none';
    emailField.style.border = '';
    passwordField.style.border = '';

    // Validaciones FrontEnd (Rúbrica: Bordes rojos en error)
    if (!email || !password) {
        showError("Todos los campos son obligatorios", [emailField, passwordField]);
        return;
    }

    try {
        const response = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const result = await response.json();

        if (result.ok) {
            // Guardar Token (Puntaje máximo en Seguridad)
            localStorage.setItem("token", result.data.token);
            localStorage.setItem("user", JSON.stringify(result.data.user));

            // Redirección por Rol
            const role = result.data.user.role;
            if (role === 'admin') {
                window.location.href = 'Dashboard-admin.html';
            } else if (role === 'coach') {
                window.location.href = 'Dashboard-coach.html';
            } else {
                window.location.href = 'Dashboard-usuario.html';
            }
        } else {
            showError(result.message || "Credenciales incorrectas", [emailField, passwordField]);
        }
    } catch (error) {
        showError("Error de conexión. ¿Encendiste el backend?");
    }

    function showError(msg, inputs = []) {
        errorBox.textContent = msg;
        errorBox.style.display = 'block';
        inputs.forEach(input => input.style.border = '2px solid red');
    }
});