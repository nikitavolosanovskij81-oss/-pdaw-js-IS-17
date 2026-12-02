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
    if (nameInput.value.trim().length < 3) {
        nameInput.classList.add('input-error');
        errName.style.display = 'block';
        return false;
    }
    nameInput.classList.remove('input-error');
    errName.style.display = 'none';
    return true;
}

function checkAge() {
    const rawVal = ageInput.value.trim();
    const age = parseInt(rawVal, 10);
    if (isNaN(age) || String(age) !== rawVal || age < 18 || age > 99) {
        ageInput.classList.add('input-error');
        errAge.style.display = 'block';
        return false;
    }
    ageInput.classList.remove('input-error');
    errAge.style.display = 'none';
    return true;
}

function checkEmail() {
    if (!emailInput.value.trim().includes('@')) {
        emailInput.classList.add('input-error');
        errEmail.style.display = 'block';
        return false;
    }
    emailInput.classList.remove('input-error');
    errEmail.style.display = 'none';
    return true;
}

// Бонус: проверка в реальном времени при вводе текста
nameInput.addEventListener('input', checkName);
ageInput.addEventListener('input', checkAge);
emailInput.addEventListener('input', checkEmail);

// Переключение цвета кнопки при изменении чекбокса
agreeCheckbox.addEventListener('change', function () {
    if (agreeCheckbox.checked) {
        submitBtn.classList.remove('btn-disabled');
        submitBtn.classList.add('btn-active');
    } else {
        submitBtn.classList.remove('btn-active');
        submitBtn.classList.add('btn-disabled');
    }
});

// Проверка при отправке формы
regForm.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!agreeCheckbox.checked) {
        return;
    }

    const okName = checkName();
    const okAge = checkAge();
    const okEmail = checkEmail();

    if (okName && okAge && okEmail) {
        const userName = nameInput.value.trim();
        formBlock.style.display = 'none';
        successText.textContent = userName + ', ne vedem vineri la ora 18:00.';
        successBlock.style.display = 'block';
    }
});