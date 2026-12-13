import * as yup from "yup";

// Les erreurs sont des clés, traduites par le formulaire dans la langue de la page (locales/, form.errors).
export type ContactErrorKey = "required" | "nameTooLong" | "emailInvalid" | "emailTooLong" | "messageTooShort" | "messageTooLong";

const error = (key: ContactErrorKey) => key;

// Règles du formulaire de contact, partagées par le navigateur et le serveur.
export const contactSchema = yup.object({
  name: yup.string().trim().required(error("required")).max(100, error("nameTooLong")),
  email: yup.string().trim().required(error("required")).email(error("emailInvalid")).max(254, error("emailTooLong")),
  message: yup
    .string()
    .trim()
    .required(error("required"))
    .min(10, error("messageTooShort"))
    .max(4000, error("messageTooLong")),
});

export type ContactInput = yup.InferType<typeof contactSchema>;
