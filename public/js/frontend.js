// Frontend JavaScript for ST School

// Modal Functions
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Profile Functions
function editProfile() {
    openModal('editProfileModal');
}

function changePassword() {
    // Create password change modal dynamically
    const modalHtml = `
        <div id="changePasswordModal" class="modal" style="display: block;">
            <div class="modal-content">
                <span class="close" onclick="closeModal('changePasswordModal')">&times;</span>
                <h2>Change Password</h2>
                <form id="changePasswordForm">
                    <div class="form-group">
                        <label for="currentPassword">Current Password:</label>
                        <input type="password" id="currentPassword" name="currentPassword" required>
                    </div>
                    <div class="form-group">
                        <label for="newPassword">New Password:</label>
                        <input type="password" id="newPassword" name="newPassword" required>
                    </div>
                    <div class="form-group">
                        <label for="confirmPassword">Confirm New Password:</label>
                        <input type="password" id="confirmPassword" name="confirmPassword" required>
                    </div>
                    <button type="submit" class="btn btn-primary">Change Password</button>
                </form>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

// Handle edit profile form submission
document.addEventListener('submit', function(e) {
    if (e.target.id === 'editProfileForm') {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        // Send update request
        fetch('/frontend/profile/update', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('Profile updated successfully!');
                closeModal('editProfileModal');
                location.reload();
            } else {
                alert('Error updating profile: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error updating profile');
        });
    }
    
    if (e.target.id === 'changePasswordForm') {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        if (data.newPassword !== data.confirmPassword) {
            alert('New passwords do not match!');
            return;
        }
        
        // Send password change request
        fetch('/frontend/profile/change-password', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('Password changed successfully!');
                closeModal('changePasswordModal');
                document.getElementById('changePasswordModal').remove();
            } else {
                alert('Error changing password: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error changing password');
        });
    }
});

// Schedule Functions
function loadSchedule() {
    const classSelect = document.getElementById('classSelect');
    const selectedClass = classSelect.value;
    
    // Reload page with selected class
    window.location.href = `/frontend/schedule?class=${selectedClass}`;
}

function filterSchedule() {
    const daySelect = document.getElementById('daySelect');
    const selectedDay = daySelect.value;
    
    const table = document.querySelector('.timetable');
    const rows = table.getElementsByTagName('tr');
    
    for (let i = 1; i < rows.length; i++) {
        if (selectedDay === 'all') {
            rows[i].style.display = '';
        } else {
            rows[i].style.display = 'none';
        }
    }
    
    if (selectedDay !== 'all') {
        const dayIndex = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'].indexOf(selectedDay);
        if (dayIndex !== -1) {
            for (let i = 1; i < rows.length; i++) {
                rows[i].style.display = '';
                const cells = rows[i].getElementsByTagName('td');
                for (let j = 1; j < cells.length; j++) {
                    if (j !== dayIndex + 1) {
                        cells[j].style.opacity = '0.3';
                    } else {
                        cells[j].style.opacity = '1';
                    }
                }
            }
        }
    }
}

// Assignment Functions
function submitAssignment(assignmentId) {
    openModal('submitAssignmentModal');
    
    // Set assignment ID in form
    const form = document.getElementById('submitAssignmentForm');
    form.dataset.assignmentId = assignmentId;
}

function viewSubmission(assignmentId) {
    // View submitted assignment
    window.open(`/frontend/assignments/${assignmentId}/submission`, '_blank');
}

function viewGradedAssignment(assignmentId) {
    // View graded assignment
    window.open(`/frontend/assignments/${assignmentId}/graded`, '_blank');
}

function downloadAssignment(assignmentId) {
    // Download assignment file
    window.location.href = `/frontend/assignments/${assignmentId}/download`;
}

// Handle assignment submission
document.addEventListener('submit', function(e) {
    if (e.target.id === 'submitAssignmentForm') {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const assignmentId = e.target.dataset.assignmentId;
        
        fetch(`/frontend/assignments/submit/${assignmentId}`, {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('Assignment submitted successfully!');
                closeModal('submitAssignmentModal');
                location.reload();
            } else {
                alert('Error submitting assignment: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error submitting assignment');
        });
    }
});

function filterAssignments() {
    const subjectFilter = document.getElementById('subjectFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    
    const assignments = document.querySelectorAll('.assignment-card');
    
    assignments.forEach(assignment => {
        const subject = assignment.querySelector('.subject-badge').textContent.toLowerCase();
        const status = assignment.querySelector('.status-badge').classList.contains('pending') ? 'pending' :
                      assignment.querySelector('.status-badge').classList.contains('submitted') ? 'submitted' :
                      assignment.querySelector('.status-badge').classList.contains('graded') ? 'graded' : 'overdue';
        
        const subjectMatch = subjectFilter === 'all' || subject.toLowerCase().includes(subjectFilter.toLowerCase());
        const statusMatch = statusFilter === 'all' || status === statusFilter;
        
        if (subjectMatch && statusMatch) {
            assignment.style.display = 'block';
        } else {
            assignment.style.display = 'none';
        }
    });
}

// Fees Functions
function selectPaymentMethod(method) {
    openModal('paymentModal');
    
    // Set payment method in form
    const paymentMethodSelect = document.getElementById('paymentMethod');
    paymentMethodSelect.value = method;
    
    // Update fee type options based on method
    updateFeeOptions(method);
}

function updateFeeOptions(method) {
    const feeTypeSelect = document.getElementById('feeType');
    feeTypeSelect.innerHTML = '<option value="">Choose fee type...</option>';
    
    // Add fee type options based on method
    const feeTypes = [
        { id: 'tuition', name: 'Tuition Fee - ₹15000' },
        { id: 'transport', name: 'Transport Fee - ₹2000' },
        { id: 'lab', name: 'Laboratory Fee - ₹3000' },
        { id: 'library', name: 'Library Fee - ₹1000' },
        { id: 'sports', name: 'Sports Fee - ₹1500' }
    ];
    
    feeTypes.forEach(fee => {
        const option = document.createElement('option');
        option.value = fee.id;
        option.textContent = fee.name;
        feeTypeSelect.appendChild(option);
    });
}

function downloadReceipt(paymentId) {
    window.location.href = `/frontend/fees/receipt/${paymentId}`;
}

// Handle fee payment
document.addEventListener('submit', function(e) {
    if (e.target.id === 'paymentForm') {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        fetch('/frontend/fees/payment', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('Payment processed successfully!');
                closeModal('paymentModal');
                location.reload();
            } else {
                alert('Error processing payment: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error processing payment');
        });
    }
});

// Update payment amount when fee type changes
document.addEventListener('change', function(e) {
    if (e.target.id === 'feeType') {
        const feeAmounts = {
            'tuition': 15000,
            'transport': 2000,
            'lab': 3000,
            'library': 1000,
            'sports': 1500
        };
        
        const amountInput = document.getElementById('paymentAmount');
        if (feeAmounts[e.target.value]) {
            amountInput.value = feeAmounts[e.target.value];
        }
    }
});

// Document viewing functions
function viewDocument(docType) {
    // Open document in new tab
    window.open(`/frontend/profile/document/${docType}`, '_blank');
}

// Utility Functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount);
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

// Initialize tooltips and other UI elements
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add loading states for buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function() {
            if (!this.classList.contains('disabled')) {
                this.classList.add('disabled');
                setTimeout(() => {
                    this.classList.remove('disabled');
                }, 2000);
            }
        });
    });
    
    // Add form validation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!form.checkValidity()) {
                e.preventDefault();
                e.stopPropagation();
            }
            form.classList.add('was-validated');
        });
    });
});

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
        color: white;
        border-radius: 8px;
        z-index: 10000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .btn:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
    
    .form-control.is-invalid {
        border-color: #dc3545;
    }
    
    .form-control.is-valid {
        border-color: #28a745;
    }
`;
document.head.appendChild(style);
