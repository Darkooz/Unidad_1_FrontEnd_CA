document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem("token");
    
    // 1. Obtener datos actuales del servidor
    try {
        const res = await fetch('http://localhost:3000/api/auth/me', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        const user = data.data || data.user;

        if (res.ok) {
            document.getElementById('edit-name').value = user.full_name || user.name;
            document.getElementById('edit-email').value = user.email;
            document.getElementById('edit-birthdate').value = user.birth_date ? user.birth_date.split('T')[0] : '';
        }
    } catch (e) { console.log("Error al cargar datos"); }

    // 2. Actualizar Datos Personales
    document.getElementById('profileForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const body = {
            name: document.getElementById('edit-name').value,
            birth_date: document.getElementById('edit-birthdate').value
        };

        const res = await fetch('http://localhost:3000/api/auth/me', {
            method: 'PUT',
            headers: { 
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(body)
        });

        if (res.ok) {
            // --- AQUÍ ESTÁ EL ARREGLO ---
            // Actualizamos la persistencia local para que al recargar se mantenga
            let user = JSON.parse(localStorage.getItem("user"));
            user.name = body.name; // Actualizamos el nombre en el objeto
            user.full_name = body.name; // Por si acaso usa full_name
            
            localStorage.setItem("user", JSON.stringify(user)); // Guardamos de vuelta
            
            alert("¡Perfil actualizado!");
            location.reload(); // Refrescamos para que el nombre cambie también en el header
        } else {
            alert("Error al actualizar los datos");
        }
    });

    // 3. Cambio de Contraseña con Validaciones de Rúbrica
    document.getElementById('passwordForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const newPass = document.getElementById('new-pass').value;
        const confirmPass = document.getElementById('confirm-pass').value;

        if (newPass.length < 8) return alert("Mínimo 8 caracteres, perro.");
        if (newPass !== confirmPass) return alert("Las claves no coinciden.");

        const res = await fetch('http://localhost:3000/api/auth/me/password', {
            method: 'PUT',
            headers: { 
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify({ 
                current_password: document.getElementById('current-pass').value, 
                new_password: newPass 
            })
        });

        if (res.ok) {
            alert("Contraseña cambiada con éxito");
            e.target.reset();
        } else {
            alert("La clave actual es incorrecta");
        }
    });
});