const supabaseUrl = 'https://golczugmkvpcvqwqfzdt.supabase.co';
const supabaseKey = 'sb_publishable_PkUD7RJZ27su-ceX5_h1EQ_x_oH46sh';
// Crée le client avec le global supabase du CDN
const client = supabase.createClient(supabaseUrl, supabaseKey);

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const messageEl = document.getElementById('message');

    try {
        console.log('Tentative de login avec :', email);
        const { data, error } = await client.auth.signInWithPassword({ email, password });

        if (error) {
            console.error('Erreur login :', error);
            messageEl.textContent = 'Erreur : ' + (error.message || 'Problème inconnu.');
            messageEl.style.color = 'red';
        } else {
            console.log('Login succès :', data);
            messageEl.textContent = 'Connexion réussie ! Redirection...';
            messageEl.style.color = 'green';
            sessionStorage.setItem('supabase.auth.token', JSON.stringify(data.session));
            setTimeout(() => { window.location.href = 'admin.html'; }, 1000);
        }
    } catch (err) {
        console.error('Erreur inattendue :', err);
        messageEl.textContent = 'Erreur technique : ' + err.message;
        messageEl.style.color = 'red';
    }
});