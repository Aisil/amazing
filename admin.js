let currentData = null;

function renderTrips() {
    const container = document.getElementById('trips-editor');
    container.innerHTML = '';
    currentData.trips.forEach((trip, index) => {
        const item = document.createElement('div');
        item.className = 'array-item';
        item.innerHTML = `
            <h4>Маршрут ${index + 1}</h4>
            <div class="form-group">
                <label>Название</label>
                <input type="text" data-type="trips" data-index="${index}" data-field="title" value="${trip.title}" required>
            </div>
            <div class="form-group">
                <label>Описание</label>
                <textarea data-type="trips" data-index="${index}" data-field="description" required>${trip.description}</textarea>
            </div>
            <div class="form-group">
                <label>Продолжительность (опционально)</label>
                <input type="text" data-type="trips" data-index="${index}" data-field="duration" value="${trip.duration || ''}">
            </div>
            <div class="form-group">
                <label>Стоимость</label>
                <input type="text" data-type="trips" data-index="${index}" data-field="price" value="${trip.price}" required>
            </div>
            <div class="form-group">
                <label>Имя файла картинки (напр. image.png)</label>
                <input type="text" data-type="trips" data-index="${index}" data-field="image" value="${trip.image}" required>
            </div>
        `;
        container.appendChild(item);
    });
}

function renderRentals() {
    const container = document.getElementById('rentals-editor');
    container.innerHTML = '';
    currentData.rentals.forEach((rental, index) => {
        const item = document.createElement('div');
        item.className = 'array-item';
        item.innerHTML = `
            <h4>Аренда ${index + 1}</h4>
            <div class="form-group">
                <label>Название</label>
                <input type="text" data-type="rentals" data-index="${index}" data-field="title" value="${rental.title}" required>
            </div>
            <div class="form-group">
                <label>Описание</label>
                <textarea data-type="rentals" data-index="${index}" data-field="description" required>${rental.description}</textarea>
            </div>
            <div class="form-group">
                <label>Стоимость</label>
                <input type="text" data-type="rentals" data-index="${index}" data-field="price" value="${rental.price}" required>
            </div>
            <div class="form-group">
                <label>Имя файла картинки (напр. image.png)</label>
                <input type="text" data-type="rentals" data-index="${index}" data-field="image" value="${rental.image}" required>
            </div>
        `;
        container.appendChild(item);
    });
}

document.getElementById('load-btn').addEventListener('click', async () => {
    try {
        const response = await fetch('api.php');
        if (!response.ok) throw new Error('Не удалось загрузить данные');
        currentData = await response.json();
        
        // Заполняем форму
        document.getElementById('hero-title').value = currentData.hero.title;
        document.getElementById('hero-subtitle').value = currentData.hero.subtitle;
        
        document.getElementById('contact-company').value = currentData.contacts.company;
        document.getElementById('contact-license').value = currentData.contacts.license;
        document.getElementById('contact-phone').value = currentData.contacts.phone;

        document.getElementById('acc-title').value = currentData.accommodation.title;
        document.getElementById('acc-desc').value = currentData.accommodation.description;
        document.getElementById('acc-link').value = currentData.accommodation.link;
        document.getElementById('acc-phone').value = currentData.accommodation.phone;

        renderTrips();
        renderRentals();

        document.getElementById('editor').style.display = 'block';
    } catch (e) {
        alert('Ошибка загрузки: ' + e.message);
    }
});

// Синхронизация данных при вводе в динамические поля
document.getElementById('editor').addEventListener('input', (e) => {
    if (e.target.hasAttribute('data-type')) {
        const type = e.target.getAttribute('data-type');
        const index = e.target.getAttribute('data-index');
        const field = e.target.getAttribute('data-field');
        currentData[type][index][field] = e.target.value;
    }
});

document.getElementById('admin-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = document.getElementById('status');
    status.textContent = 'Сохранение...';
    status.className = '';

    const password = document.getElementById('admin-pass').value;

    if(!currentData) return;

    // Обновляем статические поля
    currentData.hero.title = document.getElementById('hero-title').value;
    currentData.hero.subtitle = document.getElementById('hero-subtitle').value;
    
    currentData.contacts.company = document.getElementById('contact-company').value;
    currentData.contacts.license = document.getElementById('contact-license').value;
    currentData.contacts.phone = document.getElementById('contact-phone').value;

    currentData.accommodation.title = document.getElementById('acc-title').value;
    currentData.accommodation.description = document.getElementById('acc-desc').value;
    currentData.accommodation.link = document.getElementById('acc-link').value;
    currentData.accommodation.phone = document.getElementById('acc-phone').value;

    try {
        const response = await fetch('api.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                password: password,
                data: currentData
            })
        });

        const result = await response.json();

        if (response.ok && result.success) {
            status.textContent = 'Данные успешно сохранены!';
            status.className = 'success';
            setTimeout(() => { status.textContent = ''; }, 3000);
            window.scrollTo(0, 0);
        } else {
            throw new Error(result.error || 'Ошибка сохранения');
        }
    } catch (error) {
        status.textContent = error.message;
        status.className = 'error';
    }
});
