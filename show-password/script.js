const passwordInput = document.getElementById('password');
const toggleEye = document.getElementById('toggleEye');

toggleEye.addEventListener('click', function() {

    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    

    if (type === 'password') {
        toggleEye.classList.remove('fa-eye-slash');
        toggleEye.classList.add('fa-eye');
    } else {
        toggleEye.classList.remove('fa-eye');
        toggleEye.classList.add('fa-eye-slash');
    }
});


window.addEventListener('load', () => {
    passwordInput.focus();
});

const submitBtn = document.querySelector('.submit-btn');
submitBtn.addEventListener('click', () => {
    const password = passwordInput.value;
    if (password) {
        alert(`Password entered: ${password}`);
    } else {
        alert('Please enter a password');
    }
});