const API = 'https://jsonplaceholder.typicode.com/users';

async function usarFetch() {
    const div = document.getElementById('resultFetch');
    div.innerHTML = '⏳ Cargando...';

    try {
        const response = await fetch(API);
        const data = await response.json();

        let html = `<strong>✅ Fetch - Usuarios:</strong><br>`;
        data.slice(0, 3).forEach(user => {
            html += `${user.name} - ${user.email}<br>`;
        });

        div.innerHTML = html;
    } catch (error) {
        div.innerHTML = `❌ Error: ${error.message}`;
        div.classList.add('error');
    }
}

async function usarAxios() {
    const div = document.getElementById('resultAxios');
    div.innerHTML = '⏳ Cargando...';

    try {
        const response = await axios.get(API);
        const data = response.data;

        let html = `<strong>✅ Axios - Usuarios:</strong><br>`;
        data.slice(0, 3).forEach(user => {
            html += `${user.name} - ${user.email}<br>`;
        });

        div.innerHTML = html;
    } catch (error) {
        div.innerHTML = `❌ Error: ${error.message}`;
        div.classList.add('error');
    }
}
