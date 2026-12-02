const formBlock = document.getElementById('form-block');
const regForm = document.getElementById('reg-form');

const nameInput = document.getElementById('name');
const ageInput = document.getElementById('age');
const emailInput = document.getElementById('email');

const errName = document.getElementById('err-name');
const errAge = document.getElementById('err-age');
const errEmail = document.getElementById('err-email');

const agreeCheckbox = document.getElementById('agree');
const submitBtn = document.getElementById('btn-submit');

const successBlock = document.getElementById('success-block');
const successText = document.getElementById('success-text');

function checkName() {
    if (nameInput.value.length < 3) {
        nameInput.classList.add('input-error');
        errName.style.display = 'block';
        return false;
    }
    nameInput.classList.remove('input-error');
    errName.style.display = 'none';
    return true;
}

function checkAge() {
    const age = parseInt(ageInput.value);
    if (isNaN(age) || age < 18 || age > 99) {
        ageInput.classList.add('input-error');
        errAge.style.display = 'block';
        return false;
    }
    ageInput.classList.remove('input-error');
    errAge.style.display = 'none';
    return true;
}

function checkEmail() {
    if (!emailInput.value.includes('@')) {
        emailInput.classList.add('input-error');
        errEmail.style.display = 'block';
        return false;
    }
    emailInput.classList.remove('input-error');
    errEmail.style.display = 'none';
    return true;
}

nameInput.addEventListener('input', checkName);
ageInput.addEventListener('input', checkAge);
emailInput.addEventListener('input', checkEmail);

agreeCheckbox.addEventListener('change', function () {
    if (agreeCheckbox.checked) {
        submitBtn.classList.remove('btn-disabled');
        submitBtn.classList.add('btn-active');
    } else {
        submitBtn.classList.remove('btn-active');
        submitBtn.classList.add('btn-disabled');
    }
});

regForm.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!agreeCheckbox.checked) {
        return;
    }

    const okName = checkName();
    const okAge = checkAge();
    const okEmail = checkEmail();

    if (okName && okAge && okEmail) {
        formBlock.style.display = 'none';
        successText.textContent = nameInput.value + ', see you on Friday at 18:00.';
        successBlock.style.display = 'block';
    }
});