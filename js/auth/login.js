import { validateEmail, validateRequired } from '../utils/validation.js';
import { findUser, setCurrentUser } from '../utils/storage.js';

const form = document.getElementById('loginForm');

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

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    let isValid = true;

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
    }

    if (isValid) {
        const user = findUser(email, password);
        if (user) {
            setCurrentUser(user);
            window.location.href = 'home.html';
        } else {
            showError('email', 'Invalid email or password');
        }
    }
});
