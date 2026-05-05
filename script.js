const form = document.getElementById("registroForm");
const successBox = document.getElementById("form-success");

const fields = {
  nombre: {
    input: document.getElementById("nombre"),
    error: document.getElementById("error-nombre"),
    validate: (value) => {
      const v = value.trim();
      if (v.length === 0) return "El nombre es obligatorio.";
      if (v.length < 3) return "Debe tener al menos 3 caracteres.";
      if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(v))
        return "Solo se permiten letras y espacios.";
      return "";
    },
  },
  email: {
    input: document.getElementById("email"),
    error: document.getElementById("error-email"),
    validate: (value) => {
      const v = value.trim();
      if (v.length === 0) return "El correo es obligatorio.";
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRegex.test(v)) return "Formato de correo no válido.";
      return "";
    },
  },
  telefono: {
    input: document.getElementById("telefono"),
    error: document.getElementById("error-telefono"),
    validate: (value) => {
      const v = value.trim();
      if (v.length === 0) return "El teléfono es obligatorio.";
      if (!/^\d+$/.test(v)) return "Solo se permiten números.";
      if (v.length !== 10) return "Debe tener exactamente 10 dígitos.";
      return "";
    },
  },
  fecha: {
    input: document.getElementById("fecha"),
    error: document.getElementById("error-fecha"),
    validate: (value) => {
      if (!value) return "Selecciona una fecha.";
      const selected = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) return "La fecha no puede ser anterior a hoy.";
      return "";
    },
  },
};

function setFieldState(field, errorMessage) {
  const { input, error } = field;
  if (errorMessage) {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    error.textContent = errorMessage;
    error.classList.remove("success");
    return false;
  }
  input.classList.add("is-valid");
  input.classList.remove("is-invalid");
  error.textContent = "";
  return true;
}

function validateField(field) {
  const message = field.validate(field.input.value);
  return setFieldState(field, message);
}

function validateAll() {
  let allValid = true;
  Object.values(fields).forEach((field) => {
    const ok = validateField(field);
    if (!ok) allValid = false;
  });
  return allValid;
}

fields.nombre.input.addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ\s]/g, "");
});

fields.telefono.input.addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/\D/g, "");
});

Object.values(fields).forEach((field) => {
  field.input.addEventListener("blur", () => validateField(field));
  field.input.addEventListener("input", () => {
    if (field.input.classList.contains("is-invalid")) {
      validateField(field);
    }
  });
});

const dsToggle = document.getElementById("dsToggle");
const dsPanel = document.getElementById("designSystem");
const dsOverlay = document.getElementById("dsOverlay");
const dsClose = document.getElementById("dsClose");

function openDesignSystem() {
  dsPanel.hidden = false;
  dsOverlay.hidden = false;
  requestAnimationFrame(() => {
    dsPanel.classList.add("is-open");
    dsOverlay.classList.add("is-open");
  });
  dsToggle.setAttribute("aria-expanded", "true");
}

function closeDesignSystem() {
  dsPanel.classList.remove("is-open");
  dsOverlay.classList.remove("is-open");
  dsToggle.setAttribute("aria-expanded", "false");
  setTimeout(() => {
    dsPanel.hidden = true;
    dsOverlay.hidden = true;
  }, 300);
}

dsToggle.addEventListener("click", openDesignSystem);
dsClose.addEventListener("click", closeDesignSystem);
dsOverlay.addEventListener("click", closeDesignSystem);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && dsPanel.classList.contains("is-open")) {
    closeDesignSystem();
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  successBox.classList.remove("visible");

  if (validateAll()) {
    successBox.textContent = "¡Inscripción enviada con éxito! Te contactaremos pronto.";
    successBox.classList.add("visible");
    form.reset();
    Object.values(fields).forEach(({ input, error }) => {
      input.classList.remove("is-valid", "is-invalid");
      error.textContent = "";
    });
  } else {
    successBox.textContent = "";
  }
});
