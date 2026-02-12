// DOM Elements
const eventForm = document.getElementById('add-event-form');
const eventModal = document.getElementById('add-event-modal');
const eventsTableBody = document.getElementById('events-table-body');
const totalEventsElement = document.getElementById('total-events');

// Sample Data
let events = [
    {
        id: 1,
        name: 'Dubai Shopping Festival',
        startDate: '2026-12-15',
        endDate: '2027-01-30',
        time: '10:00',
        status: 'upcoming'
    },
    {
        id: 2,
        name: 'Global Village Cultural Fair',
        startDate: '2026-10-01',
        endDate: '2027-04-01',
        time: '16:00',
        status: 'ongoing'
    },
    {
        id: 3,
        name: 'Art Dubai',
        startDate: '2026-03-11',
        endDate: '2026-03-15',
        time: '09:00',
        status: 'completed'
    }
];

// Modal Toggle
function toggleAddEventModal() {
    eventModal.classList.toggle('hidden');
}

// Render Events Table
function renderEvents() {
    eventsTableBody.innerHTML = '';

    events.forEach(event => {
        const row = document.createElement('tr');
        row.className = 'border-b border-gray-800 hover:bg-gray-800/50 transition-colors';

        // Status Badge Logic
        let statusClass = '';
        switch (event.status) {
            case 'upcoming': statusClass = 'bg-blue-900/50 text-blue-400 border border-blue-800'; break;
            case 'ongoing': statusClass = 'bg-brand-yellow/20 text-brand-yellow border border-yellow-800/50'; break;
            case 'completed': statusClass = 'bg-green-900/50 text-green-400 border border-green-800'; break;
            case 'cancelled': statusClass = 'bg-red-900/50 text-red-400 border border-red-800'; break;
            default: statusClass = 'bg-gray-700 text-gray-400';
        }

        row.innerHTML = `
            <td class="p-6 font-medium text-white">${event.name}</td>
            <td class="p-6 text-gray-300">${event.startDate}</td>
            <td class="p-6 text-gray-300">${event.endDate}</td>
            <td class="p-6 text-gray-300">${event.time}</td>
            <td class="p-6">
                <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${statusClass}">
                    ${event.status}
                </span>
            </td>
            <td class="p-6 text-right">
                <button onclick="deleteEvent(${event.id})" class="text-gray-500 hover:text-red-500 transition-colors ml-4">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </td>
        `;

        eventsTableBody.appendChild(row);
    });

    // Update Stats
    totalEventsElement.innerText = events.length;
}

// Add Event Handler
eventForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const newEvent = {
        id: Date.now(),
        name: document.getElementById('event-name').value,
        startDate: document.getElementById('start-date').value,
        endDate: document.getElementById('end-date').value,
        time: document.getElementById('event-time').value,
        status: document.getElementById('event-status').value
    };

    events.unshift(newEvent); // Add to top
    renderEvents();
    toggleAddEventModal(); // Close modal
    eventForm.reset(); // Reset form
});

// Delete Event Handler
function deleteEvent(id) {
    if (confirm('Are you sure you want to delete this event?')) {
        events = events.filter(e => e.id !== id);
        renderEvents();
    }
}

// Initial Render
document.addEventListener('DOMContentLoaded', renderEvents);

// Close modal when clicking outside
window.onclick = function (event) {
    if (event.target == eventModal) {
        toggleAddEventModal();
    }
}
