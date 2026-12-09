import * as yup from "yup";

const required = "Ce champ est requis.";

// Règles du formulaire de contact, partagées par le navigateur et le serveur.
export const contactSchema = yup.object({
  name: yup.string().trim().required(required).max(100, "100 caractères maximum."),
  email: yup.string().trim().required(required).email("L'adresse email est invalide.").max(254, "Adresse trop longue."),
  message: yup
    .string()
    .trim()
    .required(required)
    .min(10, "Votre message est un peu court (10 caractères minimum).")
    .max(4000, "4000 caractères maximum."),
});

export type ContactInput = yup.InferType<typeof contactSchema>;
