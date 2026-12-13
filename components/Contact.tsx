import { useT } from "../hooks/useT";
import ContactForm from "./ContactForm";

export default function Contact() {
  const t = useT();
  return (
    <section id="contact" className="contact-section">
      <div className="contact-card reveal">
        <h2 className="section-title">{t.contact.title}</h2>
        <p className="lead max-[760px]:hidden">{t.contact.lead}</p>
        <ContactForm />
      </div>
    </section>
  );
}
