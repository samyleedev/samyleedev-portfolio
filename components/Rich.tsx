import { Fragment } from "react";
import type { Rich as RichParts } from "../locales";

// affiche un texte des dictionnaires, avec ses passages en gras
export default function Rich({ parts }: { parts: RichParts }) {
  return parts.map((part, i) => <Fragment key={i}>{typeof part === "string" ? part : <b>{part.b}</b>}</Fragment>);
}
