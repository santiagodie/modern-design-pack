/* Taller Veta: estado del formulario de presupuesto.
   El envío NO está conectado (content-needed #13). Este script valida y dice con claridad que no se ha enviado.
   No hace ninguna petición de red y no vacía los campos. Cuando exista el endpoint, aquí va el envío real (fetch). */
(function () {
  "use strict";

  var form = document.getElementById("form-presupuesto");
  if (!form) return;

  var summary = document.getElementById("form-errors");
  var summaryList = summary.querySelector("ul");
  var status = document.getElementById("form-status");
  var submit = form.querySelector("[data-submit]");
  var NOT_SENT = "Este formulario todavía no está conectado: tu mensaje no se ha enviado.";
  var KEPT = "Tus datos siguen en los campos.";

  var checks = {
    nombre: function (el) {
      return el.value.trim() ? "" : "Escribe tu nombre.";
    },
    email: function (el) {
      if (!el.value.trim()) return "Escribe tu email.";
      if (el.validity.typeMismatch) return "Escribe un email con este formato: nombre@ejemplo.com.";
      return "";
    },
    telefono: function (el) {
      var v = el.value.trim();
      if (!v) return ""; // opcional
      var digits = (v.match(/\d/g) || []).length;
      if (!/^[+\d\s().-]+$/.test(v) || digits < 6) {
        return "Revisa el teléfono: usa solo números, espacios y el signo +, y escribe todos los dígitos.";
      }
      return "";
    },
    mueble: function (el) {
      return el.value.trim() ? "" : "Escribe qué mueble es.";
    },
    problema: function (el) {
      return el.value.trim() ? "" : "Cuéntanos qué le pasa al mueble.";
    }
  };

  var controls = Array.prototype.slice.call(form.querySelectorAll(".field__control"));

  function errorBox(el) {
    return document.getElementById(el.id + "-error");
  }

  function labelText(el) {
    var label = form.querySelector('label[for="' + el.id + '"]');
    var clone = label.cloneNode(true);
    var opt = clone.querySelector(".field__opt");
    if (opt) opt.remove();
    return clone.textContent.trim();
  }

  // Muestra o limpia el mensaje de un campo; aria-invalid y mensaje siempre a la vez.
  function setError(el, message) {
    var box = errorBox(el);
    if (message) {
      var icon = document.createElement("span");
      icon.className = "error-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = "!";
      var text = document.createElement("span");
      text.textContent = message;
      box.replaceChildren(icon, text);
      box.hidden = false;
      el.setAttribute("aria-invalid", "true");
    } else {
      box.replaceChildren();
      box.hidden = true;
      el.removeAttribute("aria-invalid");
    }
  }

  function validate(el) {
    var message = checks[el.name](el);
    setError(el, message);
    return message;
  }

  // Resumen de errores al principio, con enlaces a cada campo.
  function renderSummary() {
    var invalid = controls.filter(function (el) {
      return el.getAttribute("aria-invalid") === "true";
    });
    summaryList.replaceChildren();
    invalid.forEach(function (el) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + el.id;
      a.textContent = labelText(el) + ": " + errorBox(el).textContent.replace(/^!/, "");
      a.addEventListener("click", function (event) {
        event.preventDefault();
        el.focus();
      });
      li.appendChild(a);
      summaryList.appendChild(li);
    });
    summary.hidden = invalid.length === 0;
    return invalid;
  }

  function clearStatus() {
    status.textContent = "";
  }

  function showStatus() {
    // Se vacía antes para que el lector de pantalla lo anuncie también al repetir el envío.
    clearStatus();
    window.setTimeout(function () {
      status.textContent = NOT_SENT + " " + KEPT;
      status.scrollIntoView({ block: "nearest" });
    }, 50);
  }

  // Tras el primer envío con errores, cada campo se revalida al escribir y al salir de él.
  controls.forEach(function (el) {
    ["input", "blur"].forEach(function (type) {
      el.addEventListener(type, function () {
        if (el.getAttribute("aria-invalid") === "true") {
          validate(el);
          renderSummary();
        }
      });
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // nunca se navega ni se envía: no hay endpoint
    clearStatus();
    controls.forEach(validate);
    var invalid = renderSummary();
    if (invalid.length) {
      summary.focus();
      return;
    }
    showStatus();
  });

  // El botón viene desactivado en el HTML: sin este script no se puede enviar nada.
  submit.disabled = false;
})();
