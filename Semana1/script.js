// =====================================================================
        // !ZoNa Chat! (1/4) — Conexión con el backend de Minerva (n8n) + Identidad
        // =====================================================================
        const MINERVA_URL = 'https://calmayletras.app.n8n.cloud/webhook/minerva-chat';

        async function minerva(payload) {
            const response = await fetch(MINERVA_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            return response.json();
        }

        function minervaEsc(str) {
            return String(str ?? '').replace(/[&<>"']/g, char => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char]));
        }

        // !ZoNa Chat! (1/4b) — Identidad: usuario con sesión o visitante anónimo (sin exigir login)
        function minervaIdentity() {
            const activeUser = typeof getLoggedUser === "function" ? getLoggedUser() : null;
            if (activeUser && activeUser.username) {
                return {
                    username: activeUser.username,
                    display_name: activeUser.fullName || activeUser.username
                };
            }

            let anonId = "";
            try {
                anonId = localStorage.getItem("minerva_anon_id") || "";
                if (!anonId) {
                    anonId = "anon_" + (window.crypto && crypto.randomUUID
                        ? crypto.randomUUID()
                        : `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`);
                    localStorage.setItem("minerva_anon_id", anonId);
                }
            } catch (err) {
                anonId = `anon_${Date.now()}`;
            }

            return {
                username: anonId,
                display_name: "Visitante !ZoNa Chat!"
            };
        }
        // !ZoNa Chat! fin (1/4)

        // =========================================================================
        // CATÁLOGO DE 32 LIBROS (CON COLORES PASTEL Y PORTADAS ÚNICAS)
        // =========================================================================
        const booksCatalog = [
            // INFANTIL (5)
            { id: 1, title: "El Bosque de las Nubes Dormidas", author: "Clara Montalvo", genre: "Infantil", rating: 4.9, price: "$38.000 COP", loanPrice: "$5.000 COP", bg1: "#F7E1D7", bg2: "#EDE0D4", icon: "bi-cloud-moon", synopsis: "Un pequeño zorro aprende a escuchar el susurro del viento y a encontrar tranquilidad antes de dormir en un bosque lleno de luciérnagas." },
            { id: 2, title: "La Taza que Guardaba Estrellas", author: "Mateo Solís", genre: "Infantil", rating: 4.8, price: "$35.000 COP", loanPrice: "$5.000 COP", bg1: "#E3EAE3", bg2: "#F5EFE6", icon: "bi-stars", synopsis: "Cada noche, la abuela de Lucía prepara una infusión mágica donde flotan constelaciones que cuentan historias de tierras lejanas." },
            { id: 3, title: "Cartas de un Caracol Viajero", author: "Elena Villalobos", genre: "Infantil", rating: 4.7, price: "$36.000 COP", loanPrice: "$5.000 COP", bg1: "#EDE0D4", bg2: "#E6CCB2", icon: "bi-envelope-paper-heart", synopsis: "Sin prisa pero con infinita curiosidad, Bartolomé recorre un jardín botánico enviando postales ilustradas a sus amigos del estanque." },
            { id: 4, title: "El Relojero de los Minutos Largos", author: "Tomás Giraldo", genre: "Infantil", rating: 4.9, price: "$40.000 COP", loanPrice: "$5.000 COP", bg1: "#F5EFE6", bg2: "#F7E1D7", icon: "bi-hourglass-split", synopsis: "En un pueblo donde todos corrían demasiado rápido, un anciano relojero descubre cómo alargar las tardes de juego y lectura." },
            { id: 5, title: "Pequeño Manual para Hablar con los Árboles", author: "Valeria Castaño", genre: "Infantil", rating: 4.8, price: "$39.000 COP", loanPrice: "$5.000 COP", bg1: "#E3EAE3", bg2: "#DCE5DC", icon: "bi-tree", synopsis: "Una guía tierna y poética para que niños y niñas descubran los secretos de las raíces, las hojas y el canto de las aves." },

            // CULTURA (5)
            { id: 6, title: "Cafetales y Tertulias de Antioquia", author: "Hernando Restrepo", genre: "Cultura", rating: 4.9, price: "$52.000 COP", loanPrice: "$6.500 COP", bg1: "#E6CCB2", bg2: "#EDE0D4", icon: "bi-cup-hot", synopsis: "Un recorrido histórico y sensorial por los cafés literarios de Medellín y las montañas donde el grano de café unió a poetas y pensadores." },
            { id: 7, title: "Arquitectura del Silencio y la Luz", author: "Isabel Cristina Vélez", genre: "Cultura", rating: 4.7, price: "$58.000 COP", loanPrice: "$7.000 COP", bg1: "#F5EFE6", bg2: "#E3EAE3", icon: "bi-columns-gap", synopsis: "Ensayo visual sobre cómo los patios interiores, bibliotecas y jardines crean espacios urbanos diseñados para la contemplación." },
            { id: 8, title: "El Arte de la Cerámica y el Té", author: "Kenji Takahashi", genre: "Cultura", rating: 4.9, price: "$54.000 COP", loanPrice: "$6.500 COP", bg1: "#EDE0D4", bg2: "#F7E1D7", icon: "bi-flower1", synopsis: "Explora la estética wabi-sabi, la belleza de lo imperfecto y los rituales ancestrales alrededor de la cerámica artesanal." },
            { id: 9, title: "Tejedoras de Memoria Andina", author: "Lucía Morales", genre: "Cultura", rating: 4.8, price: "$49.000 COP", loanPrice: "$6.000 COP", bg1: "#F7E1D7", bg2: "#E6CCB2", icon: "bi-palette", synopsis: "Crónicas sobre las comunidades artesanas que conservan los tintes naturales y los relatos simbólicos en cada telar." },
            { id: 10, title: "Historia Íntima de las Bibliotecas", author: "Alberto Manguel (Ed. Especial)", genre: "Cultura", rating: 5.0, price: "$62.000 COP", loanPrice: "$7.500 COP", bg1: "#E3EAE3", bg2: "#EDE0D4", icon: "bi-book", synopsis: "Un homenaje apasionado a los espacios que han resguardado la palabra escrita desde la antigüedad hasta nuestros días." },

            // POLÍTICA (4)
            { id: 11, title: "Ética del Cuidado y lo Común", author: "Mariana Salazar", genre: "Política", rating: 4.7, price: "$48.000 COP", loanPrice: "$6.000 COP", bg1: "#EDE0D4", bg2: "#DCE5DC", icon: "bi-people", synopsis: "Reflexión contemporánea sobre cómo construir ciudades más humanas basadas en la solidaridad vecinal y el bienestar colectivo." },
            { id: 12, title: "La Democracia de la Escucha", author: "Julián Arbeláez", genre: "Política", rating: 4.6, price: "$46.000 COP", loanPrice: "$6.000 COP", bg1: "#F5EFE6", bg2: "#E6CCB2", icon: "bi-chat-square-quote", synopsis: "Un análisis sereno sobre el valor del diálogo cívico, la deliberación pausada y el respeto en tiempos de polarización." },
            { id: 13, title: "Cartografía de la Paz Cotidiana", author: "Beatriz Eugenia Cano", genre: "Política", rating: 4.8, price: "$50.000 COP", loanPrice: "$6.000 COP", bg1: "#E3EAE3", bg2: "#F5EFE6", icon: "bi-compass", synopsis: "Relatos y propuestas sobre la reconciliación social desde las bibliotecas comunitarias y los espacios culturales de barrio." },
            { id: 14, title: "El Derecho al Tiempo Libre", author: "Federico Londoño", genre: "Política", rating: 4.7, price: "$45.000 COP", loanPrice: "$5.500 COP", bg1: "#F7E1D7", bg2: "#EDE0D4", icon: "bi-clock-history", synopsis: "Ensayo filosófico-político sobre la recuperación del descanso, la lectura y la vida contemplativa frente a la hiperproductividad." },

            // MÍSTICO (5)
            { id: 15, title: "El Jardín de los Símbolos Antiguos", author: "Aurelio Benítez", genre: "Místico", rating: 4.9, price: "$51.000 COP", loanPrice: "$6.500 COP", bg1: "#F7E1D7", bg2: "#E6CCB2", icon: "bi-moon-stars", synopsis: "Un viaje poético por los arquetipos, los sueños y el lenguaje silencioso de la intuición humana." },
            { id: 16, title: "Alquimia de la Quietud Interior", author: "Soraya Alzate", genre: "Místico", rating: 4.8, price: "$47.000 COP", loanPrice: "$6.000 COP", bg1: "#EDE0D4", bg2: "#F5EFE6", icon: "bi-brightness-alt-high", synopsis: "Meditaciones y prácticas sencillas para transformar el ruido mental en serenidad y claridad espiritual." },
            { id: 17, title: "Los Cuadernos del Ermitaño", author: "Gabriel Ocampo", genre: "Místico", rating: 4.9, price: "$49.000 COP", loanPrice: "$6.000 COP", bg1: "#E3EAE3", bg2: "#EDE0D4", icon: "bi-feather", synopsis: "Aforismos y pensamientos escritos en una cabaña de niebla sobre la conexión profunda entre el alma y la montaña." },
            { id: 18, title: "Senderos de Luz y Niebla", author: "Camila Duque", genre: "Místico", rating: 4.7, price: "$44.000 COP", loanPrice: "$5.500 COP", bg1: "#F5EFE6", bg2: "#F7E1D7", icon: "bi-sun", synopsis: "Relatos contemplativos inspirados en tradiciones místicas de oriente y occidente alrededor del asombro." },
            { id: 19, title: "El Lenguaje Secreto del Agua", author: "Nadia Benavides", genre: "Místico", rating: 4.8, price: "$48.000 COP", loanPrice: "$6.000 COP", bg1: "#DCE5DC", bg2: "#E3EAE3", icon: "bi-droplet", synopsis: "Una exploración lírica sobre los ciclos del agua, la memoria de los ríos y la fluidez emocional." },

            // RELIGIÓN (4)
            { id: 20, title: "Historia Comparada de la Compasión", author: "Dr. Rafael Mendoza", genre: "Religión", rating: 4.8, price: "$55.000 COP", loanPrice: "$6.500 COP", bg1: "#EDE0D4", bg2: "#E6CCB2", icon: "bi-heart", synopsis: "Estudio respetuoso y profundo sobre cómo las grandes tradiciones espirituales del mundo entienden la compasión y el servicio." },
            { id: 21, title: "Monasterios y Bibliotecas Medievales", author: "Clara Inés Pardo", genre: "Religión", rating: 4.9, price: "$59.000 COP", loanPrice: "$7.000 COP", bg1: "#F5EFE6", bg2: "#EDE0D4", icon: "bi-bank", synopsis: "Descubre cómo los antiguos scriptoria preservaron manuscritos clásicos y cultivaron el arte de la lectura silenciosa." },
            { id: 22, title: "Sabiduría de los Textos Sagrados", author: "Samuel Cohen", genre: "Religión", rating: 4.7, price: "$53.000 COP", loanPrice: "$6.500 COP", bg1: "#F7E1D7", bg2: "#F5EFE6", icon: "bi-journal-text", synopsis: "Antología comentada de parábolas, salmos y enseñanzas universales sobre la humildad, la gratitud y la paz." },
            { id: 23, title: "El Peregrino de la Serenidad", author: "Antonio J. Montoya", genre: "Religión", rating: 4.6, price: "$43.000 COP", loanPrice: "$5.500 COP", bg1: "#E3EAE3", bg2: "#F5EFE6", icon: "bi-signpost-split", synopsis: "Crónica espiritual de un recorrido a pie por antiguos caminos de peregrinación y ermitas rurales." },

            // CIENCIA (5)
            { id: 24, title: "El Universo en una Taza de Café", author: "Dra. Carolina Zuluaga", genre: "Ciencia", rating: 4.9, price: "$51.000 COP", loanPrice: "$6.500 COP", bg1: "#E6CCB2", bg2: "#F5EFE6", icon: "bi-atom", synopsis: "Divulgación científica amena que explica la termodinámica, la química aromática y la física cotidiana desde tu desayuno." },
            { id: 25, title: "Neurociencia de la Lectura Profunda", author: "Dr. Esteban Vallejo", genre: "Ciencia", rating: 5.0, price: "$56.000 COP", loanPrice: "$7.000 COP", bg1: "#E3EAE3", bg2: "#DCE5DC", icon: "bi-activity", synopsis: "Cómo leer libros en papel reduce el estrés, fortalece la empatía y reorganiza positivamente nuestra atención." },
            { id: 26, title: "Botánica de los Bosques de Niebla", author: "Marta Lucía Correa", genre: "Ciencia", rating: 4.8, price: "$60.000 COP", loanPrice: "$7.000 COP", bg1: "#DCE5DC", bg2: "#E3EAE3", icon: "bi-flower2", synopsis: "Guía ilustrada de orquídeas, musgos y helechos de las montañas antioqueñas y su papel vital en el clima." },
            { id: 27, title: "Astronomía para Noches Despejadas", author: "Jorge Iván Botero", genre: "Ciencia", rating: 4.9, price: "$54.000 COP", loanPrice: "$6.500 COP", bg1: "#EDE0D4", bg2: "#DCE5DC", icon: "bi-stars", synopsis: "Manual accesible para reconocer planetas, cúmulos estelares y constelaciones a simple vista desde el trópico." },
            { id: 28, title: "El Ritmo Biológico del Sueño", author: "Dra. Paula Andrea Ríos", genre: "Ciencia", rating: 4.7, price: "$47.000 COP", loanPrice: "$6.000 COP", bg1: "#F5EFE6", bg2: "#F7E1D7", icon: "bi-moon", synopsis: "Descubrimientos científicos sobre los ciclos circadianos y hábitos saludables para recuperar un descanso reparador." },

            // FICCIÓN (4)
            { id: 29, title: "La Librería de las Cartas Perdidas", author: "Sofía Echeverri", genre: "Ficción", rating: 4.9, price: "$46.000 COP", loanPrice: "$6.000 COP", bg1: "#F7E1D7", bg2: "#EDE0D4", icon: "bi-envelope-heart", synopsis: "En una esquina tranquila de Medellín, una librera encuentra cartas olvidadas dentro de libros usados y decide reunir sus historias." },
            { id: 30, title: "Crónicas del Tranvía de Otoño", author: "Daniel Mejía", genre: "Ficción", rating: 4.8, price: "$44.000 COP", loanPrice: "$5.500 COP", bg1: "#E6CCB2", bg2: "#F7E1D7", icon: "bi-train-front", synopsis: "Doce relatos entrelazados de pasajeros que coinciden cada tarde lluviosa leyendo novelas en el mismo vagón." },
            { id: 31, title: "El Botánico de Guayabal", author: "Laura Posada", genre: "Ficción", rating: 4.8, price: "$48.000 COP", loanPrice: "$6.000 COP", bg1: "#E3EAE3", bg2: "#F5EFE6", icon: "bi-flower3", synopsis: "Una novela cálida sobre un jardinero jubilado que transforma un lote abandonado en una biblioteca al aire libre." },
            { id: 32, title: "Tardes de Lluvia y Jazmín", author: "Ricardo Escobar", genre: "Ficción", rating: 4.7, price: "$45.000 COP", loanPrice: "$5.500 COP", bg1: "#EDE0D4", bg2: "#F5EFE6", icon: "bi-cloud-drizzle", synopsis: "Historia intimista sobre la amistad entre dos vecinos que comparten recetas de té y recomendaciones literarias." }
        ];

        // Estado global de filtros y adquisición
        let activeGenre = "Todos";
        let currentBook = null;
        let currentAcqMode = null;     // "Comprar" o "Préstamo"
        let currentDeliveryMode = null; // "Retirar en tienda" o "Domicilio"

        // =========================================================================
        // SISTEMA DE LOGIN Y REGISTRO (LOCALSTORAGE + USUARIO DEMO)
        // =========================================================================
        const USERS_STORAGE_KEY = "calma_letras_users_db";
        const SESSION_STORAGE_KEY = "calma_letras_active_user";

        function getUsersList() {
            const demoAccount = [{
                fullName: "Lector Calma (Demo)",
                username: "lector_calma",
                password: "calma123"
            }];
            try {
                const raw = localStorage.getItem(USERS_STORAGE_KEY);
                if (!raw) {
                    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(demoAccount));
                    return demoAccount;
                }
                return JSON.parse(raw);
            } catch (err) {
                return demoAccount;
            }
        }

        function getLoggedUser() {
            try {
                const raw = localStorage.getItem(SESSION_STORAGE_KEY);
                return raw ? JSON.parse(raw) : null;
            } catch (err) {
                return null;
            }
        }

        function saveLoggedUser(userObj) {
            try {
                if (userObj) {
                    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(userObj));
                } else {
                    localStorage.removeItem(SESSION_STORAGE_KEY);
                }
            } catch (err) {}
            syncAuthInterface();
        }

        function syncAuthInterface() {
            const user = getLoggedUser();
            const navGuest = document.getElementById("navGuestButtons");
            const navLogged = document.getElementById("navLoggedUserBox");
            const navUserLabel = document.getElementById("navActiveUsername");

            const orderGuest = document.getElementById("orderGuestAuthFields");
            const orderLogged = document.getElementById("orderLoggedAuthSummary");
            const orderVerifiedLabel = document.getElementById("orderVerifiedUserText");

            if (user) {
                navGuest.classList.add("d-none");
                navLogged.classList.remove("d-none");
                navLogged.classList.add("d-flex");
                navUserLabel.textContent = user.username;

                if (orderGuest && orderLogged) {
                    orderGuest.classList.add("d-none");
                    orderLogged.classList.remove("d-none");
                    orderVerifiedLabel.textContent = `${user.fullName} (@${user.username})`;
                }
            } else {
                navGuest.classList.remove("d-none");
                navLogged.classList.add("d-none");
                navLogged.classList.remove("d-flex");

                if (orderGuest && orderLogged) {
                    orderGuest.classList.remove("d-none");
                    orderLogged.classList.add("d-none");
                }
            }
        }

        function openAuthModal(tabName = "login") {
            switchAuthModalTab(tabName);
            const modalEl = document.getElementById("authUserModal");
            bootstrap.Modal.getOrCreateInstance(modalEl).show();
        }

        function switchAuthModalTab(tabName) {
            const btnLogin = document.getElementById("authTabLoginBtn");
            const btnReg = document.getElementById("authTabRegisterBtn");
            const formLogin = document.getElementById("modalLoginForm");
            const formReg = document.getElementById("modalRegisterForm");

            document.getElementById("modalLoginError").classList.add("d-none");
            document.getElementById("modalRegisterError").classList.add("d-none");

            if (tabName === "login") {
                btnLogin.style.backgroundColor = "var(--coffee-light)";
                btnLogin.style.color = "#FFFFFF";
                btnReg.style.backgroundColor = "transparent";
                btnReg.style.color = "var(--text-main)";
                formLogin.classList.remove("d-none");
                formReg.classList.add("d-none");
            } else {
                btnReg.style.backgroundColor = "var(--coffee-light)";
                btnReg.style.color = "#FFFFFF";
                btnLogin.style.backgroundColor = "transparent";
                btnLogin.style.color = "var(--text-main)";
                formReg.classList.remove("d-none");
                formLogin.classList.add("d-none");
            }
        }

        function verifyCredentials(username, password) {
            const users = getUsersList();
            const cleanUser = username.trim().toLowerCase();
            return users.find(u => u.username.toLowerCase() === cleanUser && u.password === password) || null;
        }

        function submitModalLogin(event) {
            event.preventDefault();
            const uVal = document.getElementById("loginUsernameField").value;
            const pVal = document.getElementById("loginPasswordField").value;
            const errBox = document.getElementById("modalLoginError");

            const matched = verifyCredentials(uVal, pVal);
            if (!matched) {
                errBox.textContent = "Usuario o contraseña incorrectos. Prueba con lector_calma / calma123 o regístrate.";
                errBox.classList.remove("d-none");
                return;
            }

            errBox.classList.add("d-none");
            saveLoggedUser(matched);
            document.getElementById("modalLoginForm").reset();
            bootstrap.Modal.getOrCreateInstance(document.getElementById("authUserModal")).hide();
            // !ZoNa Chat! (4/4a) — Cargar historial de Minerva tras iniciar sesión
            loadMinervaSession();
        }

        function submitModalRegister(event) {
            event.preventDefault();
            const fullName = document.getElementById("regNameField").value.trim();
            const username = document.getElementById("regUserField").value.trim();
            const password = document.getElementById("regPassField").value;
            const errBox = document.getElementById("modalRegisterError");

            const users = getUsersList();
            if (users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
                errBox.textContent = "Este nombre de usuario ya existe. Elige otro o inicia sesión.";
                errBox.classList.remove("d-none");
                return;
            }

            const createdUser = { fullName, username, password };
            users.push(createdUser);
            try {
                localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
            } catch (err) {}

            errBox.classList.add("d-none");
            saveLoggedUser(createdUser);
            document.getElementById("modalRegisterForm").reset();
            bootstrap.Modal.getOrCreateInstance(document.getElementById("authUserModal")).hide();
            // !ZoNa Chat! (4/4a) — Inicializar sesión de Minerva para cuenta recién registrada
            loadMinervaSession();
        }

        function logoutUser() {
            saveLoggedUser(null);
        }


         // =========================================================================
        // RENDERIZADO Y FILTRADO DEL CATÁLOGO DE 32 LIBROS
        // =========================================================================
        function renderBooksGrid(list) {
            const container = document.getElementById("booksGridContainer");
            const emptyAlert = document.getElementById("emptyCatalogAlert");
            const counterText = document.getElementById("catalogCounterText");

            if (list.length === 0) {
                container.innerHTML = "";
                emptyAlert.classList.remove("d-none");
                counterText.textContent = "0 libros encontrados";
                return;
            }

            emptyAlert.classList.add("d-none");
            counterText.textContent = `Mostrando ${list.length} libro${list.length === 1 ? "" : "s"} (${activeGenre})`;

            container.innerHTML = list.map(book => `
                <div class="col-12 col-sm-6 col-lg-3">
                    <article class="book-card">
                        <div class="illustrated-cover" style="background: linear-gradient(145deg, ${book.bg1} 0%, ${book.bg2} 100%);">
                            <span class="spine-line"></span>
                            <div class="cover-author">${book.author}</div>
                            <div class="my-auto py-2">
                                <i class="bi ${book.icon} fs-2 d-block mb-2" style="color: var(--coffee-dark);"></i>
                                <div class="cover-title">${book.title}</div>
                            </div>
                            <div style="font-size: 0.68rem; letter-spacing: 0.12em; color: rgba(61,46,36,0.6);">CALMA &amp; LETRAS</div>
                        </div>

                        <div class="p-3 p-md-4 d-flex flex-column flex-grow-1">
                            <div class="d-flex justify-content-between align-items-center mb-2">
                                <span class="badge rounded-pill" style="background-color: var(--bg-sand); color: var(--coffee-dark);">${book.genre}</span>
                                <span class="small fw-bold" style="color: var(--coffee-medium);">
                                    <i class="bi bi-star-fill text-warning me-1"></i>${book.rating.toFixed(1)}
                                </span>
                            </div>

                            <h5 class="fw-bold mb-1" style="font-size: 1.05rem;">${book.title}</h5>
                            <div class="small text-muted mb-2">${book.author}</div>
                            <p class="book-synopsis-clamp mb-3">${book.synopsis}</p>

                            <div class="mt-auto pt-2 border-top d-flex justify-content-between align-items-center" style="border-color: var(--pastel-latte) !important;">
                                <span class="fw-bold small" style="color: var(--coffee-dark);">${book.price}</span>
                                <button type="button" class="btn btn-coffee btn-sm px-3 py-2" onclick="openBookAcquisition(${book.id})">
                                    Adquirir
                                </button>
                            </div>
                        </div>
                    </article>
                </div>
            `).join("");
        }

        function selectGenreFilter(genre, dropdownItemEl = null) {
            activeGenre = genre;

            // Actualizar texto en el dropdown del navbar
            document.getElementById("navbarSelectedGenreText").textContent = `Géneros: ${genre}`;

            // Actualizar estado activo en menú desplegable
            document.querySelectorAll(".dropdown-menu-calma .dropdown-item").forEach(btn => {
                btn.classList.toggle("active", btn.textContent.includes(genre));
            });

            // Actualizar estado activo en píldoras rápidas
            document.querySelectorAll("#quickGenrePills .genre-pill").forEach(pill => {
                pill.classList.toggle("active", pill.getAttribute("data-genre") === genre);
            });

            showCatalogView();
            applyCatalogFilters();
        }

        function applyCatalogFilters() {
            const query = document.getElementById("bookSearchInput").value.trim().toLowerCase();
            const filtered = booksCatalog.filter(book => {
                const matchGenre = activeGenre === "Todos" || book.genre === activeGenre;
                const matchText = !query ||
                    book.title.toLowerCase().includes(query) ||
                    book.author.toLowerCase().includes(query) ||
                    book.genre.toLowerCase().includes(query);
                return matchGenre && matchText;
            });
            renderBooksGrid(filtered);
        }

        function resetCatalogFilters() {
            document.getElementById("bookSearchInput").value = "";
            selectGenreFilter("Todos");
        }

        // =========================================================================
        // SEGUNDA VISTA: ADQUISICIÓN (COMPRAR / PRÉSTAMO + RETIRAR / DOMICILIO)
        // =========================================================================
        function showCatalogView() {
            document.getElementById("acquisitionPageView").classList.add("d-none");
            document.getElementById("mainCatalogView").classList.remove("d-none");
        }

        function openBookAcquisition(bookId) {
            currentBook = booksCatalog.find(b => b.id === bookId);
            if (!currentBook) return;

            currentAcqMode = null;
            currentDeliveryMode = null;

            // Reiniciar UI de adquisición
            document.getElementById("btnChooseComprar").classList.remove("active");
            document.getElementById("btnChoosePrestamo").classList.remove("active");
            document.getElementById("stepDeliveryContainer").classList.add("d-none");
            document.getElementById("optionCardTienda").classList.remove("selected");
            document.getElementById("optionCardDomicilio").classList.remove("selected");
            document.getElementById("domicilioAddressBlock").classList.add("d-none");
            document.getElementById("acquisitionOrderForm").classList.add("d-none");
            document.getElementById("acquisitionReceiptBox").classList.add("d-none");
            document.getElementById("orderAuthErrorAlert").classList.add("d-none");
            document.getElementById("acquisitionOrderForm").reset();

            syncAuthInterface();

            // Rellenar datos del libro
            document.getElementById("acqGenreBadge").textContent = currentBook.genre;
            document.getElementById("acqBookTitle").textContent = currentBook.title;
            document.getElementById("acqBookAuthor").textContent = `Por ${currentBook.author}`;
            document.getElementById("acqBookSynopsis").textContent = currentBook.synopsis;
            document.getElementById("acqPurchasePrice").textContent = currentBook.price;
            document.getElementById("acqLoanPrice").textContent = currentBook.loanPrice;
            document.getElementById("acqRatingDisplay").textContent = `★ ${currentBook.rating.toFixed(1)} / 5.0`;

            document.getElementById("acqCoverWrapper").innerHTML = `
                <div class="illustrated-cover-large" style="background: linear-gradient(145deg, ${currentBook.bg1} 0%, ${currentBook.bg2} 100%);">
                    <div class="cover-author">${currentBook.author}</div>
                    <div class="my-auto py-3">
                        <i class="bi ${currentBook.icon} display-4 d-block mb-3" style="color: var(--coffee-dark);"></i>
                        <h3 class="fw-bold mb-0">${currentBook.title}</h3>
                    </div>
                    <div style="font-size: 0.75rem; letter-spacing: 0.14em; color: rgba(61,46,36,0.65);">BIBLIOTECA CALMA &amp; LETRAS</div>
                </div>
            `;

            document.getElementById("mainCatalogView").classList.add("d-none");
            document.getElementById("acquisitionPageView").classList.remove("d-none");
            window.scrollTo({top: 0, behavior: "smooth"});
        }

        function chooseAcquisitionMode(mode) {
            currentAcqMode = mode;
            currentDeliveryMode = null;

            document.getElementById("btnChooseComprar").classList.toggle("active", mode === "Comprar");
            document.getElementById("btnChoosePrestamo").classList.toggle("active", mode === "Préstamo");

            document.getElementById("acqModeLabel").textContent = mode;
            document.getElementById("stepDeliveryContainer").classList.remove("d-none");

            // Limpiar selección previa de entrega
            document.getElementById("optionCardTienda").classList.remove("selected");
            document.getElementById("optionCardDomicilio").classList.remove("selected");
            document.getElementById("domicilioAddressBlock").classList.add("d-none");
            document.getElementById("acquisitionOrderForm").classList.add("d-none");
            document.getElementById("acquisitionReceiptBox").classList.add("d-none");
            document.getElementById("orderAuthErrorAlert").classList.add("d-none");
        }

        function chooseDeliveryMethod(method) {
            currentDeliveryMode = method;

            document.getElementById("optionCardTienda").classList.toggle("selected", method === "Retirar en tienda");
            document.getElementById("optionCardDomicilio").classList.toggle("selected", method === "Domicilio");

            const addressBlock = document.getElementById("domicilioAddressBlock");
            const addressInput = document.getElementById("orderAddressInput");

            if (method === "Domicilio") {
                addressBlock.classList.remove("d-none");
                addressInput.required = true;
            } else {
                addressBlock.classList.add("d-none");
                addressInput.required = false;
            }

            document.getElementById("deliveryMethodInlineText").textContent = method;
            syncAuthInterface();
            document.getElementById("acquisitionOrderForm").classList.remove("d-none");
        }

        function confirmAcquisitionRequest(event) {
            event.preventDefault();
            const errorBox = document.getElementById("orderAuthErrorAlert");
            errorBox.classList.add("d-none");

            let activeUser = getLoggedUser();

            // Si no hay sesión activa, exigir validación de Usuario y Contraseña
            if (!activeUser) {
                const inputUser = document.getElementById("orderUsernameInput").value.trim();
                const inputPass = document.getElementById("orderPasswordInput").value;

                if (!inputUser || !inputPass) {
                    errorBox.textContent = "Debes ingresar tu Usuario y Contraseña para confirmar la entrega.";
                    errorBox.classList.remove("d-none");
                    return;
                }

                const verified = verifyCredentials(inputUser, inputPass);
                if (!verified) {
                    errorBox.textContent = "Usuario o contraseña incorrectos. Verifica tus datos o usa lector_calma / calma123.";
                    errorBox.classList.remove("d-none");
                    return;
                }

                saveLoggedUser(verified);
                activeUser = verified;
            }

            let destinationInfo = "Sede Principal (Cl. 16 #55-129, Guayabal, Medellín)";
            if (currentDeliveryMode === "Domicilio") {
                const addr = document.getElementById("orderAddressInput").value.trim();
                const zone = document.getElementById("orderZoneInput").value;
                destinationInfo = `${addr} (${zone})`;
            }

            const orderNumber = "#CL-" + Math.floor(1000 + Math.random() * 9000);
            document.getElementById("receiptOrderCode").textContent = orderNumber;
            document.getElementById("receiptSummaryDetails").innerHTML = `
                Lector: <strong>${activeUser.fullName}</strong> (<code>@${activeUser.username}</code>)<br>
                Libro: <em>"${currentBook.title}"</em> (${currentBook.author})<br>
                Modalidad: <strong>${currentAcqMode}</strong> — <strong>${currentDeliveryMode}</strong><br>
                Punto / Dirección: ${destinationInfo}
            `;

            document.getElementById("stepDeliveryContainer").classList.add("d-none");
            document.getElementById("acquisitionReceiptBox").classList.remove("d-none");
        }

        // =========================================================================
        // RESERVA CAFÉ Y LECTURA ($10.000 COP)
        // =========================================================================
        function confirmCafeBooking(event) {
            event.preventDefault();
            const drink = document.getElementById("cafeDrinkChoice").value;
            const seats = parseInt(document.getElementById("cafeSeatsChoice").value, 10);
            const total = (seats * 10000).toLocaleString("es-CO");

            const successBox = document.getElementById("cafeBookingSuccess");
            successBox.innerHTML = `
                <strong>¡Cupo reservado con éxito!</strong><br>
                Reservaste <strong>${seats} cupo(s)</strong> para Café y Lectura (Total: <strong>$${total} COP</strong>) con bebida: <em>${drink}</em>. Te esperamos el sábado en Cl. 16 #55-129, Guayabal.
            `;
            successBox.classList.remove("d-none");
            document.getElementById("cafeSubmitBtn").disabled = true;
        }







        // =========================================================================
        // CHAT ASISTENTE LITERARIO IA: MINERVA (!ZoNa Chat!)
        // =========================================================================
        function toggleMinervaChat(open) {
            const panel = document.getElementById("minervaChatPanel");
            const tab = document.getElementById("minervaFloatingTab");
            if (open) {
                panel.classList.remove("d-none");
                tab.classList.add("d-none");
                // !ZoNa Chat! (4/4b) — Mostrar aviso de transparencia una vez y cargar historial sin requerir login
                if (!window.__minervaNoticeShown) {
                    showMinervaNotice();
                    window.__minervaNoticeShown = true;
                }
                if (!window.__minervaHistoryLoaded) {
                    window.__minervaHistoryLoaded = true;
                    loadMinervaSession();
                }
            } else {
                panel.classList.add("d-none");
                tab.classList.remove("d-none");
            }
        }

        function appendMinervaMessage(htmlContent, isUser = false) {
            const box = document.getElementById("minervaMessagesBox");
            const div = document.createElement("div");
            div.className = isUser ? "chat-bubble-user" : "chat-bubble-bot";
            div.innerHTML = htmlContent;
            box.appendChild(div);
            box.scrollTop = box.scrollHeight;
        }

        // !ZoNa Chat! (3/4) — Aviso de transparencia + carga de historial
        function showMinervaNotice() {
            appendMinervaMessage(
                "<strong>Aviso de IA:</strong> Soy <strong>Minerva</strong>, una <strong>Inteligencia Artificial (IA)</strong> y <strong>no estás hablando con una persona real</strong>. " +
                "<strong>No te pediré datos personales</strong>; solo atiendo solicitudes de esta página y nuestros libros (comparativas, puntuaciones y búsquedas personalizadas según tu interés)."
            );
        }

        async function loadMinervaSession() {
            const identity = minervaIdentity();
            try {
                const data = await minerva({
                    ...identity,
                    action: "load"
                });
                const history = Array.isArray(data && data.history) ? data.history : [];
                if (history.length > 0) {
                    appendMinervaMessage("<em>Retomamos tu conversación anterior:</em>");
                    history.forEach(item => {
                        if (item && item.content) {
                            appendMinervaMessage(
                                minervaEsc(item.content).replace(/\n/g, "<br>"),
                                item.role === "user"
                            );
                        }
                    });
                }
            } catch (e) {
                // Si el backend de n8n aún no está publicado o conectado, el chat sigue disponible sin historial externo
            }
        }
        // !ZoNa Chat! fin (3/4)

        function sendQuickMinervaQuery(text) {
            document.getElementById("minervaUserInput").value = text;
            processMinervaQuery(text);
            document.getElementById("minervaUserInput").value = "";
        }

        function handleMinervaSubmit(event) {
            event.preventDefault();
            const input = document.getElementById("minervaUserInput");
            const text = input.value.trim();
            if (!text) return;
            input.value = "";
            processMinervaQuery(text);
        }

        // Respaldo local por si el webhook de n8n aún no ha sido publicado o conectado a Gemini
        function buildLocalMinervaFallback(userText) {
            const q = userText.toLowerCase();

            if (q.includes("puntuacion") || q.includes("puntuados") || q.includes("mejor") || q.includes("estrella") || q.includes("top")) {
                const topBooks = [...booksCatalog].sort((a, b) => b.rating - a.rating).slice(0, 4);
                const items = topBooks.map(b =>
                    `<li class="mb-1"><strong>${minervaEsc(b.title)}</strong> (${minervaEsc(b.genre)}) — ★ <strong>${b.rating.toFixed(1)}</strong> <button type="button" class="btn btn-link btn-sm p-0 ms-1" style="color: var(--coffee-medium);" onclick="openBookAcquisition(${b.id}); toggleMinervaChat(false);">Ver</button></li>`
                ).join("");
                return `<strong>!ZoNa Chat!</strong> • Libros mejor puntuados del catálogo:<ul class="ps-3 mt-1 mb-0">${items}</ul>`;
            }

            if (q.includes("compar") || q.includes("versus") || q.includes("diferencia")) {
                const b1 = booksCatalog[5];
                const b2 = booksCatalog[24];
                return `<strong>!ZoNa Chat!</strong> • Comparativa del catálogo:<br><br>1️⃣ <strong>${minervaEsc(b1.title)}</strong> (${minervaEsc(b1.genre)}) — ★ ${b1.rating} | Compra: ${b1.price} | Préstamo: ${b1.loanPrice}<br><br>2️⃣ <strong>${minervaEsc(b2.title)}</strong> (${minervaEsc(b2.genre)}) — ★ ${b2.rating} | Compra: ${b2.price} | Préstamo: ${b2.loanPrice}`;
            }

            const keywords = q
                .replace("buscar por interés:", "")
                .replace("interes", "")
                .replace("libros de", "")
                .replace("sobre", "")
                .split(/[\s,]+/)
                .filter(w => w.length > 3);

            const matches = booksCatalog.filter(book =>
                keywords.some(kw =>
                    book.title.toLowerCase().includes(kw) ||
                    book.genre.toLowerCase().includes(kw) ||
                    book.synopsis.toLowerCase().includes(kw) ||
                    book.author.toLowerCase().includes(kw)
                )
            );

            if (matches.length > 0) {
                const shown = matches.slice(0, 4);
                const list = shown.map(b =>
                    `<li class="mb-1"><strong>${minervaEsc(b.title)}</strong> (${minervaEsc(b.genre)} • ★ ${b.rating}) <button type="button" class="btn btn-link btn-sm p-0 ms-1" style="color: var(--coffee-medium);" onclick="openBookAcquisition(${b.id}); toggleMinervaChat(false);">Adquirir</button></li>`
                ).join("");
                return `<strong>!ZoNa Chat!</strong> • Lecturas según tu interés:<ul class="ps-3 mt-1 mb-0">${list}</ul>`;
            }

            return `<strong>!ZoNa Chat!</strong> • Como Minerva (IA), no te pediré datos personales. Puedes preguntarme por <em>"mejores puntuados"</em>, <em>"comparar libros"</em> o un tema como <em>"café"</em>, <em>"místico"</em> o <em>"ciencia"</em>.`;
        }

        // !ZoNa Chat! (2/4) — Envío de mensajes a Minerva (funciona con o sin login)
        async function processMinervaQuery(userText) {
            appendMinervaMessage(userText, true);

            appendMinervaMessage("<em>• Minerva está escribiendo…</em>");
            const box = document.getElementById("minervaMessagesBox");
            const typingNode = box.lastElementChild;

            const identity = minervaIdentity();

            try {
                const data = await minerva({
                    ...identity,
                    action: "chat",
                    message: userText
                });

                typingNode.remove();

                const replyText = data && data.reply ? data.reply : "";
                if (!replyText) {
                    appendMinervaMessage(buildLocalMinervaFallback(userText));
                    return;
                }

                let html = `<strong>!ZoNa Chat!</strong><br>` + minervaEsc(replyText).replace(/\n/g, "<br>");
                if (data.sources && Array.isArray(data.sources) && data.sources.length > 0) {
                    html += "<br><small>" + data.sources.map(s => {
                        const href = typeof s === "string" ? s : (s.uri || s.url || "#");
                        const label = typeof s === "string" ? "Fuente" : (s.title || "Fuente");
                        return `<a href="${minervaEsc(href)}" target="_blank" rel="noopener">${minervaEsc(label)}</a>`;
                    }).join(" · ") + "</small>";
                }
                appendMinervaMessage(html);
            } catch (e) {
                typingNode.remove();
                // Respaldo automático si el workflow en n8n aún no está publicado o la credencial de Gemini está pendiente
                appendMinervaMessage(buildLocalMinervaFallback(userText));
            }
        }
        // !ZoNa Chat! fin (2/4)

        // Inicialización al cargar la página
        document.addEventListener("DOMContentLoaded", () => {
            getUsersList();
            syncAuthInterface();
            renderBooksGrid(booksCatalog);
        });
