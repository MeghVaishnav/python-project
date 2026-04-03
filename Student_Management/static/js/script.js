// Custom JavaScript for Student Management System

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const tableRows = document.querySelectorAll('#studentsTable tbody tr');
            
            tableRows.forEach(row => {
                const text = row.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    row.style.display = '';
                    row.classList.add('fade-in');
                } else {
                    row.style.display = 'none';
                }
            });

            // Show no results message if needed
            const visibleRows = document.querySelectorAll('#studentsTable tbody tr:not([style*="display: none"])');
            const noResultsMsg = document.getElementById('noResultsMessage');
            
            if (visibleRows.length === 0 && !noResultsMsg) {
                const tbody = document.querySelector('#studentsTable tbody');
                const noRow = document.createElement('tr');
                noRow.id = 'noResultsMessage';
                noRow.innerHTML = `
                    <td colspan="6" class="text-center py-4">
                        <i class="bi bi-search fs-1 text-muted"></i>
                        <p class="text-muted mt-2">No students found matching "${searchTerm}"</p>
                    </td>
                `;
                tbody.appendChild(noRow);
            } else if (visibleRows.length > 0 && noResultsMsg) {
                noResultsMsg.remove();
            }
        });
    }

    // Course filter functionality
    const courseFilter = document.getElementById('courseFilter');
    if (courseFilter) {
        courseFilter.addEventListener('change', function() {
            const selectedCourse = this.value.toLowerCase();
            const tableRows = document.querySelectorAll('#studentsTable tbody tr');
            
            tableRows.forEach(row => {
                if (selectedCourse === '') {
                    row.style.display = '';
                } else {
                    const courseCell = row.querySelector('td:nth-child(3)');
                    const course = courseCell.textContent.toLowerCase();
                    if (course.includes(selectedCourse)) {
                        row.style.display = '';
                    } else {
                        row.style.display = 'none';
                    }
                }
            });
        });
    }

    // Sort functionality
    const sortBy = document.getElementById('sortBy');
    if (sortBy) {
        sortBy.addEventListener('change', function() {
            const sortField = this.value;
            const tbody = document.querySelector('#studentsTable tbody');
            const rows = Array.from(tbody.querySelectorAll('tr'));
            
            rows.sort((a, b) => {
                let aValue, bValue;
                
                switch(sortField) {
                    case 'name':
                        aValue = a.querySelector('td:nth-child(1)').textContent.trim();
                        bValue = b.querySelector('td:nth-child(1)').textContent.trim();
                        break;
                    case 'email':
                        aValue = a.querySelector('td:nth-child(2)').textContent.trim();
                        bValue = b.querySelector('td:nth-child(2)').textContent.trim();
                        break;
                    case 'course':
                        aValue = a.querySelector('td:nth-child(3)').textContent.trim();
                        bValue = b.querySelector('td:nth-child(3)').textContent.trim();
                        break;
                    case 'age':
                        aValue = parseInt(a.querySelector('td:nth-child(5)').textContent);
                        bValue = parseInt(b.querySelector('td:nth-child(5)').textContent);
                        return aValue - bValue;
                }
                
                return aValue.localeCompare(bValue);
            });
            
            // Re-append sorted rows
            rows.forEach(row => tbody.appendChild(row));
        });
    }

    // Auto-hide flash messages after 5 seconds
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        setTimeout(() => {
            alert.classList.add('fade');
            setTimeout(() => {
                alert.remove();
            }, 500);
        }, 5000);
    });

    // Confirm delete actions
    const deleteButtons = document.querySelectorAll('form[onsubmit*="confirm"]');
    deleteButtons.forEach(form => {
        form.addEventListener('submit', function(e) {
            const confirmed = confirm('Are you sure you want to delete this student? This action cannot be undone.');
            if (!confirmed) {
                e.preventDefault();
            }
        });
    });

    // Form validation enhancement
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span class="spinner"></span> Processing...';
                
                // Re-enable after 3 seconds if form hasn't submitted
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = submitBtn.getAttribute('data-original-text') || 'Submit';
                }, 3000);
            }
        });
    });

    // Phone number formatting
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 0 && !value.startsWith('+')) {
                value = '+' + value;
            }
            e.target.value = value;
        });
    });

    // Email validation
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            const email = this.value;
            if (email && !isValidEmail(email)) {
                this.classList.add('is-invalid');
                showInvalidFeedback(this, 'Please enter a valid email address');
            } else {
                this.classList.remove('is-invalid');
                hideInvalidFeedback(this);
            }
        });
    });

    // Age validation
    const ageInputs = document.querySelectorAll('input[type="number"][id="age"]');
    ageInputs.forEach(input => {
        input.addEventListener('input', function() {
            const age = parseInt(this.value);
            if (age < 16 || age > 100) {
                this.classList.add('is-invalid');
                showInvalidFeedback(this, 'Age must be between 16 and 100');
            } else {
                this.classList.remove('is-invalid');
                hideInvalidFeedback(this);
            }
        });
    });

    // Dynamic form field validation
    const requiredInputs = document.querySelectorAll('input[required], select[required]');
    requiredInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (!this.value.trim()) {
                this.classList.add('is-invalid');
                showInvalidFeedback(this, 'This field is required');
            } else {
                this.classList.remove('is-invalid');
                hideInvalidFeedback(this);
            }
        });
    });

    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Back to top button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
    backToTopBtn.className = 'btn btn-primary position-fixed';
    backToTopBtn.style.cssText = 'bottom: 20px; right: 20px; z-index: 1000; display: none; width: 50px; height: 50px; border-radius: 50%;';
    backToTopBtn.setAttribute('title', 'Back to top');
    document.body.appendChild(backToTopBtn);

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.display = 'block';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Initialize tooltips for back to top button
    new bootstrap.Tooltip(backToTopBtn);
});

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showInvalidFeedback(element, message) {
    let feedback = element.nextElementSibling;
    if (!feedback || !feedback.classList.contains('invalid-feedback')) {
        feedback = document.createElement('div');
        feedback.className = 'invalid-feedback';
        element.parentNode.insertBefore(feedback, element.nextSibling);
    }
    feedback.textContent = message;
}

function hideInvalidFeedback(element) {
    const feedback = element.nextElementSibling;
    if (feedback && feedback.classList.contains('invalid-feedback')) {
        feedback.remove();
    }
}

// Export functions for use in templates
window.StudentManagement = {
    isValidEmail,
    showInvalidFeedback,
    hideInvalidFeedback
};
