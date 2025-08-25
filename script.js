document.addEventListener('DOMContentLoaded', function() {
  generateCaptcha();

  const fields = [
    { id: "child-name", regex: /^[A-Za-z\s]{2,50}$/, message: "Only letters allowed (min 2 characters)" },
    { id: "child-aadhaar", regex: /^\d{12}$/, message: "Enter 12-digit Aadhaar number" },
    { id: "parent-name", regex: /^[A-Za-z\s]{2,50}$/, message: "Only letters allowed (min 2 characters)" },
    { id: "parent-aadhaar", regex: /^\d{12}$/, message: "Enter 12-digit Aadhaar number" },
    { id: "parent-pan", regex: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, message: "Enter valid PAN (e.g. ABCDE1234F)" },
    { id: "phone", regex: /^[0-9]{10}$/, message: "Enter valid 10-digit phone number" },
    { id: "email", regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
    { id: "city", regex: /^[A-Za-z\s]{2,30}$/, message: "City name must be letters only" },
    { id: "state", regex: /^[A-Za-z\s]{2,30}$/, message: "State must be letters only" },
    { id: "zipcode", regex: /^[0-9]{4,6}$/, message: "Enter valid ZIP (4–6 digits)" },
  ];

  // Real-time validation
  fields.forEach(field => {
    const input = document.getElementById(field.id);
    const errorDiv = document.getElementById(field.id + "-error");
    input.addEventListener("input", function() {
      validateField(input, field.regex, field.message, errorDiv);
    });
  });

  // Form submission
  document.getElementById('registration-form').addEventListener('submit', function(event) {
    let isValid = true;

    fields.forEach(field => {
      const input = document.getElementById(field.id);
      const errorDiv = document.getElementById(field.id + "-error");
      if (!validateField(input, field.regex, field.message, errorDiv)) {
        isValid = false;
      }
    });

    // Birth Certificate check
    const birthCert = document.getElementById("birth-certificate");
    const birthError = document.getElementById("birth-certificate-error");
    if (!birthCert.value) {
      birthError.textContent = "Please upload Birth Certificate ❌";
      birthError.className = "error-message invalid";
      isValid = false;
    } else {
      birthError.textContent = "File uploaded ✅";
      birthError.className = "error-message valid";
    }

    // Payment check
    const payment = document.getElementById("payment");
    const paymentError = document.getElementById("payment-error");
    if (!payment.value) {
      paymentError.textContent = "Select payment method ❌";
      paymentError.className = "error-message invalid";
      isValid = false;
    } else {
      paymentError.textContent = "Valid ✅";
      paymentError.className = "error-message valid";
    }

    // Captcha validation
    const captchaInput = document.getElementById("captcha-input").value.trim();
    const captchaError = document.getElementById("captcha-input-error");
    if (captchaInput !== window.captchaText) {
      captchaError.textContent = "Captcha is incorrect ❌";
      captchaError.className = "error-message invalid";
      isValid = false;
    } else {
      captchaError.textContent = "Captcha matched ✅";
      captchaError.className = "error-message valid";
    }

    if (!isValid) {
      event.preventDefault();
      alert("Please correct errors before submitting!");
    } else {
      alert("🎉 Preschool Registration Successful! Thank you for enrolling.");
    }
  });
});

function validateField(input, regex, message, errorDiv) {
  if (input.value.trim() === "") {
    errorDiv.textContent = "This field is required ❌";
    errorDiv.className = "error-message invalid";
    return false;
  } else if (!regex.test(input.value.trim())) {
    errorDiv.textContent = message + " ❌";
    errorDiv.className = "error-message invalid";
    return false;
  } else {
    errorDiv.textContent = "Valid ✅";
    errorDiv.className = "error-message valid";
    return true;
  }
}

function generateCaptcha() {
  const captchaContainer = document.getElementById('captcha-container');
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let captchaText = '';
  for (let i = 0; i < 6; i++) {
    captchaText += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  window.captchaText = captchaText;
  captchaContainer.textContent = captchaText;
  captchaContainer.style.fontWeight = "bold";
  captchaContainer.style.fontSize = "20px";
  captchaContainer.style.letterSpacing = "3px";
}
