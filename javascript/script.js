document.addEventListener("DOMContentLoaded", () => {
    // 1. Lógica del Menú de Hamburguesa (de clase)
    let hmbButton = document.querySelector(".hmb-button");
    let navNode = document.querySelector("header nav");
    if (hmbButton && navNode) {
        hmbButton.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            navNode.classList.toggle("hidden");
        });
    }

    // 2. Buscador de Centros Educativos (centros.html)
    const inputBuscarCentro = document.getElementById("buscarCentroInput");
    const selectNivelCentro = document.getElementById("filtroNivelSelect");
    const tarjetasCentros = document.querySelectorAll(".centro-item");

    if (inputBuscarCentro && selectNivelCentro && tarjetasCentros.length) {
        const filtrarCentros = () => {
            const texto = inputBuscarCentro.value.toLowerCase().trim();
            const nivel = selectNivelCentro.value;

            tarjetasCentros.forEach((card) => {
                const contenido = card.textContent.toLowerCase();
                const nivelCard = card.dataset.nivel || "";
                const coincideTexto = contenido.includes(texto);
                const coincideNivel = nivel === "todos" || nivelCard === nivel;

                if (coincideTexto && coincideNivel) {
                    card.classList.remove("hidden-item");
                } else {
                    card.classList.add("hidden-item");
                }
            });
        };

        inputBuscarCentro.addEventListener("input", filtrarCentros);
        selectNivelCentro.addEventListener("change", filtrarCentros);
    }

    // 3. Consulta de Seguimiento de Trámites (tramites.html)
    const btnConsultarTramite = document.getElementById("btnConsultarTramite");
    if (btnConsultarTramite) {
        btnConsultarTramite.addEventListener("click", () => {
            const codigo = document.getElementById("txtCodigoConsulta").value.trim().toUpperCase();
            const boxEstado = document.getElementById("estadoConsultaBox");
            if (!codigo) {
                boxEstado.innerHTML = `<p class="warning">Ingresa un número de expediente o código (Ej: DME-CMP-202601).</p>`;
                return;
            }
            boxEstado.innerHTML = `<div class="info-box" style="border-left:5px solid #0b4f8a;">
                <span class="badge gold">En Revisión de Secretaría</span>
                <h4>Expediente: ${codigo}</h4>
                <p><strong>Estado actual:</strong> Documentación verificada. Lista para firma del Director Municipal.</p>
                <p><strong>Tiempo estimado de entrega:</strong> 24 horas hábiles.</p>
            </div>`;
        });
    }

    // 4. Panel de Administrador para publicar comunicados (tramites.html -> index.html)
    const adminForm = document.getElementById("adminComunicadoForm");
    if (adminForm) {
        adminForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const clave = document.getElementById("adminPass").value;
            const mensajeAdmin = document.getElementById("adminStatus");

            if (clave !== "campamento2026") {
                mensajeAdmin.innerHTML = `<p class="warning">Clave administrativa incorrecta. (Demo: campamento2026)</p>`;
                return;
            }

            const titulo = document.getElementById("adminTitulo").value.trim();
            const categoria = document.getElementById("adminCategoria").value;
            const detalle = document.getElementById("adminDetalle").value.trim();

            if (!titulo || !detalle) {
                mensajeAdmin.innerHTML = `<p class="warning">Completa el título y el contenido del comunicado.</p>`;
                return;
            }

            const guardados = JSON.parse(localStorage.getItem("comunicadosCampamento") || "[]");
            guardados.unshift({
                titulo,
                categoria,
                detalle,
                fecha: new Date().toLocaleDateString("es-HN")
            });
            localStorage.setItem("comunicadosCampamento", JSON.stringify(guardados));

            mensajeAdmin.innerHTML = `<p style="color:#15803d;font-weight:bold;">Comunicado publicado. Ya aparece en la sección de Noticias de Inicio.</p>`;
            adminForm.reset();
        });
    }

    // Cargar comunicados publicados desde el Panel Admin en index.html
    const contenedorNoticias = document.getElementById("contenedorNoticias");
    if (contenedorNoticias) {
        const guardados = JSON.parse(localStorage.getItem("comunicadosCampamento") || "[]");
        guardados.forEach((item) => {
            const card = document.createElement("div");
            card.setAttribute("data-role", "card");
            card.className = "card";
            card.innerHTML = `
                <div data-role="card-header" class="card-header">
                    <img src="https://picsum.photos/id/180/320/200" alt="${item.titulo}" />
                </div>
                <div data-role="card-body" class="suggested">
                    <span class="badge gold">${item.categoria}</span>
                    <h3>${item.titulo}</h3>
                    <p>${item.detalle}</p>
                    <em>Publicado: ${item.fecha}</em>
                </div>
                <div data-role="card-footer" class="suggested">
                    <a href="comunidad.html#docentes" class="btn-institucional">Ver Detalles</a>
                </div>
            `;
            contenedorNoticias.prepend(card);
        });
    }
});