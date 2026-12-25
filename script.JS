const form = document.getElementById('form');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const button = form.querySelector('button');

const strengthText = document.createElement('small');
strengthText.className = 'strength';
password.parentElement.appendChild(strengthText);

document.querySelectorAll('.form-control').forEach(control => {
    const icon = document.createElement('span');
    icon.classList.add('icon');
    control.appendChild(icon);
});

username.addEventListener('input', validateUsername);
email.addEventListener('input', validateEmail);
password.addEventListener('input', () => {
    validatePassword();
    checkStrength();
    validateConfirmPassword();
});
confirmPassword.addEventListener('input', validateConfirmPassword);

button.disabled = true;

function validateUsername() {
    const value = username.value.trim();

    if (value === '') {
        setError(username, 'Username cannot be blank');
        return false;
    } else if (!isNaN(value)) {
        setError(username, 'Username cannot be a number');
        return false;
    } else {
        setSuccess(username);
        return true;
    }
}

function validateEmail() {
    const value = email.value.trim();

    if (value === '') {
        setError(email, 'Email cannot be blank');
        return false;
    } else if (!isValidEmail(value)) {
        setError(email, 'Email is not valid');
        return false;
    } else {
        setSuccess(email);
        return true;
    }
}

function validatePassword() {
    const value = password.value.trim();

    if (value === '') {
        setError(password, 'Password cannot be blank');
        return false;
    } else if (value.length < 6) {
        setError(password, 'Minimum 6 characters required');
        return false;
    } else {
        setSuccess(password);
        return true;
    }
}

function validateConfirmPassword() {
    const value = confirmPassword.value.trim();

    if (value === '') {
        setError(confirmPassword, 'Confirm password required');
        return false;
    } else if (value !== password.value.trim()) {
        setError(confirmPassword, 'Passwords do not match');
        return false;
    } else {
        setSuccess(confirmPassword);
        return true;
    }
}


function checkStrength() {
    const value = password.value;
    let strength = 0;

    if (value.length >= 6) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/[0-9]/.test(value)) strength++;
    if (/[@$!%*?&]/.test(value)) strength++;

    if (value === '') {
        strengthText.innerText = '';
    } else if (strength <= 1) {
        strengthText.innerText = 'Weak 🔴';
        strengthText.style.color = 'red';
    } else if (strength === 2 || strength === 3) {
        strengthText.innerText = 'Medium 🟠';
        strengthText.style.color = 'orange';
    } else {
        strengthText.innerText = 'Strong 🟢';
        strengthText.style.color = 'green';
    }
}

function setError(input, message) {
    const formControl = input.parentElement;
    formControl.className = 'form-control error';

    const small = formControl.querySelector('small');
    small.innerText = message;

    const icon = formControl.querySelector('.icon');
    icon.innerText = '❌';

    updateButtonState();
}

function setSuccess(input) {
    const formControl = input.parentElement;
    formControl.className = 'form-control success';

    const icon = formControl.querySelector('.icon');
    icon.innerText = '✔';

    updateButtonState();
}


function isValidEmail(email) {
    const re = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    return re.test(email);
}

// Only looks at the fields. Checking them again from here made the two call each other forever.
function updateButtonState() {
    const fields = [...document.querySelectorAll('.form-control')];
    button.disabled = !fields.every(field => field.classList.contains('success'));
}

form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!button.disabled) {
        alert("Form submitted successfully!");
    }
});