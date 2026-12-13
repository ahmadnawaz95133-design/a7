const storageKey = 'a7-registrations';

function readRegistrations() {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

function writeRegistrations(registrations) {
    localStorage.setItem(storageKey, JSON.stringify(registrations));
}

const form = document.querySelector('#entry-form');

if (form) {
    const formStatus = document.querySelector('#form-status');

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const formData = new FormData(form);
        const registration = {
            name: formData.get('name') || '',
            email: formData.get('email') || '',
            username: formData.get('username') || '',
            password: '',
            user_type: formData.get('user_type') || '',
            terms: formData.get('terms') || '',
            source: formData.get('source') || '',
            submittedAt: new Date().toISOString()
        };

        const registrations = readRegistrations();
        registrations.push(registration);
        writeRegistrations(registrations);

        form.reset();
        if (formStatus) {
            formStatus.textContent = 'Details saved. View them on the Registered users page.';
        }
        form.querySelector('[name="name"]').focus();
    });
}

const tableRows = document.querySelector('#table-rows');

if (tableRows) {
    const tableStatus = document.querySelector('#table-status');
    const clearButton = document.querySelector('#clear-table');

    function renderRegistrations() {
        tableRows.innerHTML = '';
        const registrations = readRegistrations();

        registrations.forEach(function (registration) {
            const row = document.createElement('tr');
            const columns = tableRows.closest('table').querySelectorAll('thead th[data-field]');

            columns.forEach(function (column) {
                const fieldName = column.dataset.field;
                const cell = document.createElement('td');
                cell.textContent = fieldName === 'password' ? '' : (registration[fieldName] || '');
                row.appendChild(cell);
            });

            tableRows.appendChild(row);
        });

        if (tableStatus) {
            tableStatus.textContent = registrations.length
                ? registrations.length + ' registration(s) saved.'
                : 'No saved registrations.';
        }
    }

    if (clearButton) {
        clearButton.addEventListener('click', function () {
            localStorage.removeItem(storageKey);
            renderRegistrations();
        });
    }

    renderRegistrations();
}