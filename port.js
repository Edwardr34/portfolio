function sendEmail() {  
    var params = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      message: document.getElementById("message").value,
    };

    const serviceId = "service_2y5iz1v";
    const templateId = "template_1aadenj";

    emailjs.send(serviceId, templateId, params)
      .then((res) => {
        
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("message").value = "";
        alert("Your message sent!");
        console.log(res);
      })
      .catch((err) => {
        console.error(err);
        alert("Oops! Something went wrong.");
      });
  }
  document.getElementById("theme-toggle").addEventListener("click", () => {
  const body = document.body;
  const icon = document.getElementById("theme-icon");

  body.classList.toggle("bg-dark");
  body.classList.toggle("text-light");

  if (icon.classList.contains("fa-moon")) {
    icon.classList.replace("fa-moon", "fa-sun");
  } else {
    icon.classList.replace("fa-sun", "fa-moon");
  }
});