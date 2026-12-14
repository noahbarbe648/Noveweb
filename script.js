document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const data = new FormData(form);
  const name = data.get("name");
  const email = data.get("email");
  const message = data.get("message");

  const subject = encodeURIComponent("Demande de projet web — " + name);
  const body = encodeURIComponent(
    "Bonjour Noveweb,\n\n" +
    "Nom / entreprise : " + name + "\n" +
    "Email : " + email + "\n\n" +
    "Projet :\n" + message + "\n\n" +
    "Merci."
  );

  window.location.href =
    "mailto:noah2.02333@gmail.com?subject=" + subject + "&body=" + body;
});
