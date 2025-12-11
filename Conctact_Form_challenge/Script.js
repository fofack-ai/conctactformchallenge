

const form=document.getElementById('form');

form.addEventListener('submit', function (e) {
    e.preventDefault(); // Empêche l'envoi automatique du formulaire

    const firstname=document.getElementById('firstname');
    const lastname=document.getElementById('lastname');
    const email=document.getElementById('email');
    const message=document.getElementById('message');
    const radios = document.getElementsByName('query');
    const consent = document.getElementById("consent");

    const firstnameError = document.getElementById('firstname-error');
    const lastnameError = document.getElementById('lastname-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    const radioError = document.getElementById('radio-error');
    const consentError = document.getElementById("consent-error");

    let isValid = true;

    if (firstname.value.trim() === "") {
      firstnameError.style.display = "block";
      firstname.style.border = "1px solid red";
      isValid = false;
    } else {
      firstnameError.style.display = "none";
    }

    if (lastname.value.trim() === "") {
      lastnameError.style.display = "block";
      lastname.style.border = "1px solid red";
      isValid = false;
    } else {
      lastnameError.style.display = "none";
    }

    if (email.value.trim() === "" || !email.value.includes("@")) {
      emailError.style.display = "block";
      email.style.border = "1px solid red";
      isValid = false;
    } else {
      emailError.style.display = "none";
    }

    let radioChecked = false;
    for (let i = 0; i < radios.length; i++) {
      if (radios[i].checked) {
        radioChecked = true;
        break;
      }
    }
    if (!radioChecked) {
      radioError.style.display = "block";
      isValid = false;
    } else {
      radioError.style.display = "none";
    }

    if (!consent.checked) {
      consentError.style.display = "block";
      isValid = false;
    } else {
      consentError.style.display = "none";
    }

    if (message.value.trim() === "") {
      messageError.style.display = "block";
      message.style.border = "1px solid red";
      isValid = false;
    } else {
      messageError.style.display = "none";
    }

    if (isValid) {
      alert("Thanks for completing the form.We'll be in touch soon!");
      form.reset();
    }
    [firstname, lastname, email, message].forEach(input => {
      input.style.border = "2px solid gray";
    });
  });