const supabaseUrl = 'https://golczugmkvpcvqwqfzdt.supabase.co';
const supabaseKey = 'sb_publishable_PkUD7RJZ27su-ceX5_h1EQ_x_oH46sh';
// Crée le client avec le global supabase du CDN
const client = supabase.createClient(supabaseUrl, supabaseKey);

document.getElementById('appointmentForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        first_name: document.getElementById('firstName').value.trim(),
        last_name: document.getElementById('lastName').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        service: document.getElementById('service').value,
        appointment_date: document.getElementById('date').value,
        appointment_time: document.getElementById('time').value,
        message: document.getElementById('message').value.trim()
    };

    const messageEl = document.getElementById('formMessage');

    // Validation basique
    if (!formData.first_name || !formData.last_name || !formData.email || !formData.phone || !formData.service || !formData.appointment_date || !formData.appointment_time) {
        messageEl.textContent = 'Veuillez remplir tous les champs obligatoires.';
        messageEl.style.color = 'red';
        return;
    }

    try {
        console.log('Envoi des données à Supabase :', formData); // Pour débog
        const { data, error } = await client.from('appointments').insert([formData]);
        
        if (error) {
            console.error('Erreur Supabase :', error);
            messageEl.textContent = 'Erreur : ' + (error.message || 'Problème inconnu. Vérifiez la console.');
            messageEl.style.color = 'red';
        } else {
            console.log('Succès :', data);
            messageEl.textContent = 'Rendez-vous confirmé ! Nous vous contacterons bientôt.';
            messageEl.style.color = 'green';
            document.getElementById('appointmentForm').reset();
        }
    } catch (err) {
        console.error('Erreur inattendue :', err);
        messageEl.textContent = 'Erreur technique : ' + err.message;
        messageEl.style.color = 'red';
    }
});