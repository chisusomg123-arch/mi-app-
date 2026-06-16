document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. PANTALLA DE CARGA (index.html)
    // ==========================================
    const progressBar = document.getElementById("progressBar");
    let porcentaje = 0;

    if (progressBar) {
        setTimeout(() => {
            const interval = setInterval(() => {
                porcentaje += 1;
                progressBar.style.width = porcentaje + "%";

                if (porcentaje >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        window.location.href = "home.html"; 
                    }, 200);
                }
            }, 30); 
        }, 1500); 
    }

    // ==========================================
    // 2. PANTALLA RECREATIVA - TIMER (recreational.html)
    // ==========================================
    const timerElement = document.querySelector('.timer-counter');
    if (timerElement) {
        let tiempoRestante = 45; 
        
        const countdown = setInterval(() => {
            tiempoRestante -= 1;
            timerElement.textContent = tiempoRestante;

            if (tiempoRestante <= 0) {
                clearInterval(countdown);
                alert("¡Se acabó tu tiempo de juego! Hora de volver a estudiar.");
                window.location.href = "weekly.html"; 
            }
        }, 1000); 
    }

    // ==========================================
    // 3. PANTALLA DE CONCENTRACIÓN (concentration.html)
    // ==========================================
    const checkboxes = document.querySelectorAll('.toggle-switch input');
    
    if (checkboxes.length > 0) {
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const appItem = e.target.closest('.app-item');
                if (appItem) {
                    const icon = appItem.querySelector('.app-icon');
                    if (icon) {
                        if (!e.target.checked) {
                            icon.style.opacity = "0.4"; // Si desactivas el switch, el logo se vuelve transparente
                        } else {
                            icon.style.opacity = "1";   // Bloqueado total (opacidad completa)
                        }
                    }
                }
            });
        });
    }
});
function addTask() {
    const input = document.getElementById('newTaskInput');
    const container = document.getElementById('taskContainer');
    if (input.value.trim() !== "") {
        const li = document.createElement('li');
        li.textContent = input.value;
        // Eliminar tarea al hacer clic
        li.onclick = () => li.remove();
        container.appendChild(li);
        input.value = "";
    }
}