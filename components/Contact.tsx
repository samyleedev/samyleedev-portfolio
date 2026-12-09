import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-card reveal">
        <h2 className="section-title">On en parle ?</h2>
        <p className="lead max-[760px]:hidden">Mon profil vous intéresse ? Écrivez-moi, je réponds vite.</p>
        <ContactForm />
      </div>
    </section>
  );
}
