document.getElementById("contact").addEventListener("submit", function (e) {
  e.preventDefault();

  const yourWhatsApp = "201000514415"; 

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  const text = `👋 عميل جديد من الموقع:\n\nالاسم: ${name}\nرقم الهاتف: ${phone}\nالرسالة: ${message}`;

  const url = `https://wa.me/${yourWhatsApp}?text=${encodeURIComponent(text)}`;

  window.open(url, "_blank");
});
