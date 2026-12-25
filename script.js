document.addEventListener('DOMContentLoaded', function() {
  var email = document.getElementById('email');
  var confirmEmail = document.getElementById('confirm');

  function checkEmailMatch() {

    if (email.value !== confirmEmail.value) {
      confirmEmail.setCustomValidity('Email addresses must match.');


      confirmEmail.style.borderColor = 'red';


      alert('Please enter matching email addresses.');
    } else {
      confirmEmail.setCustomValidity('');


      confirmEmail.style.borderColor = 'green';


      alert('Verification successful.');


    }
  }

  email.addEventListener('change', checkEmailMatch);
  confirmEmail.addEventListener('change', checkEmailMatch);
});
