document.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch('data.json');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();

        // ── Hero ──
        document.getElementById('hero-title').textContent = data.hero.title;
        document.getElementById('hero-subtitle').textContent = data.hero.subtitle;

        // ── Trips ──
        const tripsContainer = document.getElementById('trips-container');
        tripsContainer.innerHTML = '';

        data.trips.forEach(trip => {
            const card = document.createElement('div');
            card.className = 'bg-white rounded-2xl border border-outline-variant/50 shadow-sm flex flex-col p-6 gap-6';

            // Locations list (trip 3)
            let locationsHtml = '';
            if (trip.locations && trip.locations.length > 0) {
                locationsHtml = '<ul class="list-disc list-inside text-on-surface-variant leading-relaxed">';
                trip.locations.forEach(loc => { locationsHtml += `<li>${loc}</li>`; });
                locationsHtml += '</ul>';
            }

            // Extras line
            let extrasHtml = '';
            if (trip.extras) {
                extrasHtml = `<p class="text-on-surface-variant font-semibold">${trip.extras}</p>`;
            }

            // Prices rows
            let pricesHtml = '';
            trip.prices.forEach(p => {
                pricesHtml += `
                    <div class="flex justify-between items-center">
                        <span class="text-on-surface-variant">${p.label}</span>
                        <span class="font-bold text-primary text-lg">${p.value}</span>
                    </div>`;
            });

            // Image or placeholder
            let imageHtml = '';
            if (trip.image) {
                imageHtml = `
                    <div class="relative h-64 md:h-80 w-full rounded-xl overflow-hidden bg-slate-100">
                        <img src="${trip.image}" alt="${trip.title}" class="w-full h-full object-cover" onerror="this.parentElement.innerHTML='<div class=\\'absolute inset-0 flex items-center justify-center text-slate-400\\'><span class=\\'material-symbols-outlined text-5xl\\'>photo_library</span></div>'">
                    </div>`;
            } else {
                imageHtml = `
                    <div class="relative h-64 md:h-80 w-full rounded-xl overflow-hidden bg-slate-100">
                        <div class="absolute inset-0 flex items-center justify-center text-slate-400">
                            <span class="material-symbols-outlined text-5xl">photo_library</span>
                        </div>
                    </div>`;
            }

            card.innerHTML = `
                <div class="flex flex-col gap-2 border-b border-outline-variant/30 pb-4">
                    <h3 class="font-display text-2xl font-bold text-on-surface">${trip.id}. ${trip.title}</h3>
                    ${trip.duration ? `<span class="bg-blue-50 text-primary w-fit px-3 py-1 rounded-full text-sm font-semibold">${trip.duration}</span>` : ''}
                </div>
                
                ${imageHtml}

                <div class="flex flex-col gap-4">
                    <p class="text-on-surface-variant leading-relaxed">${trip.description}</p>
                    ${locationsHtml}
                    ${extrasHtml}
                    
                    <div class="border-t border-outline-variant/30 pt-4 flex flex-col gap-2">
                        ${pricesHtml}
                    </div>
                </div>

                <button class="w-full bg-primary text-white font-semibold py-4 rounded-xl hover:bg-blue-700 transition-colors">
                    Оставить заявку
                </button>
            `;
            tripsContainer.appendChild(card);
        });

        // ── Rentals ──
        const rentalsContainer = document.getElementById('rentals-container');
        rentalsContainer.innerHTML = '';

        data.rentals.forEach(rental => {
            const card = document.createElement('div');
            card.className = 'bg-blue-50 rounded-2xl border border-blue-100 shadow-sm flex flex-col p-6 gap-6';

            // Note
            let noteHtml = '';
            if (rental.note) {
                noteHtml = `<p class="text-on-surface-variant text-sm">${rental.note}</p>`;
            }

            // Prices
            let pricesHtml = '';
            rental.prices.forEach((p, i) => {
                const isFirst = i === 0;
                pricesHtml += `
                    <div class="flex justify-between items-center">
                        <span class="text-on-surface-variant ${isFirst ? 'font-medium' : ''}">${p.label}</span>
                        <span class="font-bold text-primary ${isFirst ? 'text-lg' : ''} text-right whitespace-pre-line">${p.value}</span>
                    </div>`;
            });

            // Image or icon placeholder
            const icon = rental.icon || 'directions_boat';
            let imageHtml = '';
            if (rental.image) {
                imageHtml = `
                    <div class="relative h-64 w-full rounded-xl overflow-hidden bg-slate-100">
                        <img src="${rental.image}" alt="${rental.title}" class="w-full h-full object-cover" onerror="this.parentElement.innerHTML='<div class=\\'absolute inset-0 flex items-center justify-center text-slate-400\\'><span class=\\'material-symbols-outlined text-5xl\\'>${icon}</span></div>'">
                    </div>`;
            } else {
                imageHtml = `
                    <div class="relative h-64 w-full rounded-xl overflow-hidden bg-slate-100">
                        <div class="absolute inset-0 flex items-center justify-center text-slate-400">
                            <span class="material-symbols-outlined text-5xl">${icon}</span>
                        </div>
                    </div>`;
            }

            card.innerHTML = `
                <div class="flex flex-col gap-2 border-b border-blue-200 pb-4">
                    <h3 class="font-display text-2xl font-bold text-on-surface">${rental.id}. ${rental.title}</h3>
                </div>
                
                ${imageHtml}

                <div class="flex flex-col gap-4">
                    <p class="text-on-surface-variant leading-relaxed">${rental.description}</p>
                    ${noteHtml}
                    
                    <div class="border-t border-blue-200 pt-4 flex flex-col gap-3">
                        ${pricesHtml}
                    </div>
                </div>

                <button class="w-full bg-primary text-white font-semibold py-4 rounded-xl hover:bg-blue-700 transition-colors">
                    Оставить заявку
                </button>
            `;
            rentalsContainer.appendChild(card);
        });

        // ── Accommodation ──
        document.getElementById('acc-title').textContent = data.accommodation.title;
        document.getElementById('acc-desc').textContent = data.accommodation.description;
        document.getElementById('acc-link').href = data.accommodation.link;
        document.getElementById('acc-link').textContent = data.accommodation.link;
        document.getElementById('acc-phone').textContent = data.accommodation.phone;

        // ── Contacts ──
        document.getElementById('contact-phone').textContent = 'К.т. ' + data.contacts.phone;
        document.getElementById('contact-company').textContent = data.contacts.company;
        document.getElementById('contact-license').textContent = data.contacts.license;

        // ── Map ──
        if (data.map) {
            const map = L.map('map').setView([data.map.lat, data.map.lng], data.map.zoom);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors'
            }).addTo(map);
            L.marker([data.map.lat, data.map.lng]).addTo(map)
                .bindPopup(`<b>${data.contacts.company}</b><br>Точка отправления`)
                .openPopup();
        }

        // ── Year ──
        document.getElementById('current-year').textContent = new Date().getFullYear();

    } catch (error) {
        console.error('Error loading data:', error);
    }
});
