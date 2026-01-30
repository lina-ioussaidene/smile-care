const supabaseUrl = 'https://golczugmkvpcvqwqfzdt.supabase.co';
const supabaseKey = 'sb_publishable_PkUD7RJZ27su-ceX5_h1EQ_x_oH46sh';
// Crée le client avec le global supabase du CDN
const client = supabase.createClient(supabaseUrl, supabaseKey);

let currentPage = 1;
const pageSize = 5;

const sessionData = sessionStorage.getItem('supabase.auth.token');
const session = sessionData ? JSON.parse(sessionData) : null;

if (session) {
    client.auth.setSession(session).catch(console.error);
} else {
    window.location.href = 'admin-login.html';
}

async function loadAppointments(page = 1) {
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    const { data, error, count } = await client
        .from("appointments")
        .select("*", { count: "exact" })
        .order("created_at", { ascending: false })
        .range(from, to);

    if (error) {
        console.error('Erreur de chargement :', error);
        alert('Erreur lors du chargement des rendez-vous : ' + error.message);
        return;
    }

    document.getElementById("counter").innerText = `Total demandes : ${count || 0}`;

    const tbody = document.getElementById("appointments-table");
    tbody.innerHTML = "";
    (data || []).forEach(app => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${app.first_name} ${app.last_name}</td>
            <td>${app.email}</td>
            <td>${app.phone}</td>
            <td>${app.service}</td>
            <td>${app.appointment_date}</td>
            <td>${app.appointment_time}</td>
            <td>${app.status}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="deleteAppointment('${app.id}')">Supprimer</button>
            </td>
        `;
        tbody.appendChild(row);
    });

    renderPagination(count || 0, page);
}

function renderPagination(total, page) {
    const totalPages = Math.ceil(total / pageSize);
    const pagination = document.getElementById("pagination");
    pagination.innerHTML = "";

    for (let i = 1; i <= totalPages; i++) {
        const li = document.createElement("li");
        li.className = `page-item ${i === page ? "active" : ""}`;
        li.innerHTML = `<a class="page-link" href="#">${i}</a>`;
        li.addEventListener("click", (e) => {
            e.preventDefault();
            currentPage = i;
            loadAppointments(currentPage);
        });
        pagination.appendChild(li);
    }
}

async function deleteAppointment(id) {
    const { error } = await client.from("appointments").delete().eq("id", id);
    if (error) {
        alert("Erreur suppression: " + error.message);
    } else {
        loadAppointments(currentPage);
    }
}

document.getElementById('logout').addEventListener('click', async () => {
    const { error } = await client.auth.signOut();
    if (error) {
        alert("Erreur déconnexion: " + error.message);
    }
    sessionStorage.removeItem('supabase.auth.token');
    window.location.href = 'admin-login.html';
});

loadAppointments(currentPage);