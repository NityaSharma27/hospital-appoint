// =============================================
//   MediCloud — Hospital Appointment System
//   script.js
// =============================================


// =============================================
//   TAB NAVIGATION
// =============================================

/**
 * Switches the visible tab panel.
 * @param {string} name - The tab name (matches id like "tab-overview")
 * @param {HTMLElement} clickedBtn - The button that was clicked
 */
function showTab(name, clickedBtn) {
  // Hide all tab panels
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.remove('active');
  });

  // Deactivate all nav buttons
  document.querySelectorAll('.main-tabs button').forEach(btn => {
    btn.classList.remove('active');
  });

  // Show selected tab panel and mark button as active
  document.getElementById('tab-' + name).classList.add('active');
  clickedBtn.classList.add('active');
}


// =============================================
//   CODE SNIPPET TAB SWITCHING
// =============================================

/**
 * Switches the visible AWS code block.
 * @param {string} name - The code section name (e.g. "lambda", "dynamo")
 * @param {HTMLElement} clickedBtn - The tab button clicked
 */
function showCode(name, clickedBtn) {
  // Hide all code blocks
  document.querySelectorAll('.code-block').forEach(block => {
    block.classList.remove('active');
  });

  // Deactivate all code tabs
  document.querySelectorAll('.code-tab').forEach(tab => {
    tab.classList.remove('active');
  });

  // Show selected code block and mark tab active
  document.getElementById('code-' + name).classList.add('active');
  clickedBtn.classList.add('active');
}


// =============================================
//   APPOINTMENT BOOKING
// =============================================

/**
 * Handles the "Book Appointment" form submission.
 * Simulates an API call to AWS Lambda via API Gateway.
 */
function bookAppointment() {
  // Read form values
  const name  = document.getElementById('pName').value.trim();
  const age   = document.getElementById('pAge').value.trim();
  const phone = document.getElementById('pPhone').value.trim();
  const email = document.getElementById('pEmail').value.trim();
  const dept  = document.getElementById('pDept').value;
  const doc   = document.getElementById('pDoc').value;
  const date  = document.getElementById('pDate').value;
  const time  = document.getElementById('pTime').value;
  const symptoms = document.getElementById('pSymptoms').value.trim();

  // Validate required fields
  if (!name || !email || !dept || !doc || !date || !time) {
    alert('Please fill in all required fields.');
    return;
  }

  // Simulate API Gateway → Lambda call (loading state)
  const btn = document.querySelector('.btn-book');
  btn.textContent = '⏳ Booking via AWS Lambda...';
  btn.disabled = true;

  // Simulate network delay (1.8s)
  setTimeout(() => {
    // Generate a random appointment token (like AWS would return)
    const token = Math.random().toString(36).substring(2, 10).toUpperCase();

    // Show success toast with token
    document.getElementById('token').textContent = token;
    document.getElementById('toast').style.display = 'block';

    // Update button to success state
    btn.textContent = '✅ Booked Successfully!';
    btn.style.background = 'linear-gradient(135deg, #2a9d8f, #1d7a72)';

    // Add the new appointment to the appointments array
    appointments.unshift({
      name:   name,
      email:  email,
      dept:   dept,
      doc:    doc.split('—')[0].trim(),
      date:   date,
      time:   time,
      status: 'pending',
      id:     'APT-' + token
    });

    // Re-render the appointments list
    renderAppointments('all');

  }, 1800);
}


// =============================================
//   APPOINTMENTS DATA & RENDERING
// =============================================

// Sample appointment data (in production, this would come from DynamoDB via Lambda)
let appointments = [
  {
    name: 'Priya Verma',
    doc:  'Dr. Ananya Sharma',
    dept: 'Cardiology',
    date: '2025-04-25',
    time: '09:00 AM',
    status: 'confirmed',
    id: 'APT-A1B2C3D4'
  },
  {
    name: 'Rahul Singh',
    doc:  'Dr. Vikram Nair',
    dept: 'Neurology',
    date: '2025-04-25',
    time: '10:30 AM',
    status: 'pending',
    id: 'APT-E5F6G7H8'
  },
  {
    name: 'Sunita Devi',
    doc:  'Dr. Priya Mehta',
    dept: 'Orthopedics',
    date: '2025-04-26',
    time: '02:00 PM',
    status: 'confirmed',
    id: 'APT-I9J0K1L2'
  },
  {
    name: 'Amir Khan',
    doc:  'Dr. Rohan Das',
    dept: 'Dermatology',
    date: '2025-04-24',
    time: '11:00 AM',
    status: 'cancelled',
    id: 'APT-M3N4O5P6'
  },
  {
    name: 'Kavita Iyer',
    doc:  'Dr. Sunita Rao',
    dept: 'Pediatrics',
    date: '2025-04-27',
    time: '03:00 PM',
    status: 'pending',
    id: 'APT-Q7R8S9T0'
  }
];

// Department emoji icons map
const deptIcons = {
  'Cardiology':       '❤️',
  'Neurology':        '🧠',
  'Orthopedics':      '🦴',
  'Dermatology':      '🌿',
  'Pediatrics':       '👶',
  'General Medicine': '🏥',
  'ENT':              '👂',
  'Ophthalmology':    '👁️'
};

/**
 * Renders the appointments list filtered by status.
 * @param {string} filter - 'all' | 'confirmed' | 'pending' | 'cancelled'
 */
function renderAppointments(filter) {
  const listEl = document.getElementById('appt-list');

  // Filter appointments
  const filtered = (filter === 'all')
    ? appointments
    : appointments.filter(a => a.status === filter);

  // Build HTML for each appointment card
  if (filtered.length === 0) {
    listEl.innerHTML = '<p style="color:#aaa; padding:20px;">No appointments found.</p>';
    return;
  }

  listEl.innerHTML = filtered.map((appt, index) => {
    const icon = deptIcons[appt.dept] || '🏥';

    return `
      <div class="appointment-card ${appt.status}" id="card-${index}">
        <div class="appt-avatar">${icon}</div>

        <div class="appt-info">
          <div class="appt-name">
            ${appt.name}
            <span style="font-weight:400; color:#888; font-size:12px;">— ${appt.id}</span>
          </div>
          <div class="appt-meta">
            ${appt.doc} &nbsp;·&nbsp; ${appt.dept} &nbsp;·&nbsp; ${appt.date} at ${appt.time}
          </div>
        </div>

        <span class="appt-status ${appt.status}">${appt.status}</span>

        <div class="appt-actions">
          <button class="appt-btn" onclick="confirmAppt(${index})">✅ Confirm</button>
          <button class="appt-btn cancel" onclick="cancelAppt(${index})">❌ Cancel</button>
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Filters the appointment list and updates active button.
 * @param {string} filter - Status filter
 * @param {HTMLElement} btn - The filter button that was clicked
 */
function filterAppts(filter, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderAppointments(filter);
}

/**
 * Confirms a specific appointment.
 * In production, this would call PATCH /appointments/{id} on API Gateway.
 * @param {number} index - Index of the appointment in the array
 */
function confirmAppt(index) {
  appointments[index].status = 'confirmed';
  renderAppointments('all');
  // Reset filter buttons to show "All"
  document.querySelectorAll('.filter-btn')[0].classList.add('active');
}

/**
 * Cancels a specific appointment.
 * In production, this would call DELETE /appointments/{id} on API Gateway.
 * @param {number} index - Index of the appointment in the array
 */
function cancelAppt(index) {
  appointments[index].status = 'cancelled';
  renderAppointments('all');
  document.querySelectorAll('.filter-btn')[0].classList.add('active');
}


// =============================================
//   INITIALIZATION
// =============================================

// Render appointments list when page loads
renderAppointments('all');