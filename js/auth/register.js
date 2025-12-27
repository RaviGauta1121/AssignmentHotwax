import { validateEmail, validatePassword, validateRequired, validatePasswordMatch } from '../utils/validation.js';
import { saveUser, getUsers } from '../utils/storage.js';

const form = document.getElementById('registerForm');

const showError = (fieldId, message) => {
    const errorElement = document.getElementById(`${fieldId}Error`);
    errorElement.textContent = message;
};

const clearErrors = () => {
    document.querySelectorAll('.error').forEach(el => el.textContent = '');
};

form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    let isValid = true;

    if (!validateRequired(name)) {
        showError('name', 'Name is required');
        isValid = false;
    }

    if (!validateRequired(email)) {
        showError('email', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError('email', 'Please enter a valid email');
        isValid = false;
    }

    if (!validateRequired(password)) {
        showError('password', 'Password is required');
        isValid = false;
    } else if (!validatePassword(password)) {
        showError('password', 'Password must be at least 6 characters');
        isValid = false;
    }

    if (!validatePasswordMatch(password, confirmPassword)) {
        showError('confirmPassword', 'Passwords do not match');
        isValid = false;
    }

    if (isValid) {
        const users = getUsers();
        if (users.find(user => user.email === email)) {
            showError('email', 'Email already exists');
            return;
        }

        saveUser({ name, email, password });
        alert('Registration successful! Please login.');
        window.location.href = 'login.html';
    }
});
