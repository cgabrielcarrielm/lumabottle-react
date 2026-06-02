import { useState } from "react";
import FormField from "./FormField.jsx";

const emptyForm = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function validate() {
    const nextErrors = {};
    if (form.name.trim().length < 3) nextErrors.name = "Escribe un nombre de al menos 3 caracteres.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Escribe un correo valido.";
    if (form.message.trim().length < 10) nextErrors.message = "El mensaje debe tener al menos 10 caracteres.";
    return nextErrors;
  }

  function updateField(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
    setSent(false);
  }

  function sendForm(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setForm(emptyForm);
      setSent(true);
    }
  }

  return (
    <section className="contact section" id="contacto">
      <div>
        <p className="eyebrow">Contacto</p>
        <h2>Solicita mas informacion.</h2>
        <p>Completa el formulario y te contactaremos pronto.</p>
      </div>
      <form className="contact-form" noValidate onSubmit={sendForm}>
        <FormField label="Nombre" name="name" value={form.name} error={errors.name} onChange={updateField} />
        <FormField label="Correo" name="email" type="email" value={form.email} error={errors.email} onChange={updateField} />
        <FormField label="Mensaje" name="message" type="textarea" rows="4" value={form.message} error={errors.message} onChange={updateField} />
        <button className="button" type="submit">Enviar formulario</button>
        {sent && <p className="success">Formulario enviado correctamente.</p>}
      </form>
    </section>
  );
}
