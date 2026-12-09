import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import Swal from "sweetalert2";
import emailjs from "@emailjs/browser";

const ContactForm = () => {
  const formSchema = Yup.object({
    name: Yup.string().required("Ce champ est requis."),
    subject: Yup.string().required("Ce champ est requis."),
    email: Yup.string()
      .email("L'adresse email est invalide.")
      .required("Ce champ est requis."),
    message: Yup.string().required("Ce champ est requis"),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(formSchema),
  });

  const onSubmit = (data: Yup.InferType<typeof formSchema>) => {
    reset();
    emailjs
      .send(
        process.env.NEXT_PUBLIC_SERVICE_ID as string,
        process.env.NEXT_PUBLIC_TEMPLATE_ID as string,
        data,
        process.env.NEXT_PUBLIC_USER_ID
      )
      .then(() => {
        reset();
        Swal.fire({
          title: "Message envoyé !",
          text: "Merci ! Je reviens vers vous au plus vite !",
          icon: "success",
          confirmButtonText: "Ok",
        });
      })
      .catch(() => {
        Swal.fire({
          title: "Oups, une erreur est survenue !",
          text: "Le message n'a pas été correctement envoyé, réessayez, ou envoyez moi directement un email à l'adresse suivante : samy.levy.dev@gmail.com",
          icon: "error",
          confirmButtonText: "Ok",
        });
      });
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-2.5">
      <input {...register("name")} placeholder="Nom" className="field" />
      <p className="field-error">{errors.name?.message}</p>
      <input {...register("email")} type="email" placeholder="Email" className="field" />
      <p className="field-error">{errors.email?.message}</p>
      <input {...register("subject")} placeholder="Objet" className="field" />
      <p className="field-error">{errors.subject?.message}</p>
      <textarea {...register("message")} placeholder="Votre message…" rows={3} className="field resize-none" />
      <p className="field-error">{errors.message?.message}</p>
      <button type="submit" className="glow-button justify-self-start">
        <i aria-hidden />
        <span>Envoyer</span>
      </button>
    </form>
  );
};

export default ContactForm;
