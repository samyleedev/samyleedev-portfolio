import { describe, expect, it } from "vitest";
import { contactSchema } from "../lib/contactSchema";

const valid = { name: "Ana", email: "ana@example.com", message: "Bonjour, parlons de votre projet." };

// renvoie les champs en erreur (vide si le message est valide)
async function invalidFields(input: object) {
  try {
    await contactSchema.validate(input, { abortEarly: false });
    return [];
  } catch (e) {
    return (e as { inner: { path: string }[] }).inner.map((err) => err.path);
  }
}

describe("contactSchema", () => {
  it("accepts a valid message and trims fields", async () => {
    const result = await contactSchema.validate({ ...valid, name: "  Ana ", email: " ana@example.com " });
    expect(result).toEqual(valid);
  });

  it("rejects missing name, invalid email, too-short message", async () => {
    expect(await invalidFields({ name: " ", email: "pas-un-email", message: "court" })).toEqual(
      expect.arrayContaining(["name", "email", "message"]),
    );
  });

  it("rejects name over 100, email over 254, message over 4000 chars", async () => {
    const tooLong = {
      name: "a".repeat(101),
      email: `${"a".repeat(64)}@${"b".repeat(186)}.com`,
      message: "m".repeat(4001),
    };
    expect(await invalidFields(tooLong)).toEqual(expect.arrayContaining(["name", "email", "message"]));
  });

  it("uses error keys, not sentences", async () => {
    try {
      await contactSchema.validate({ name: " ", email: "x", message: "court" }, { abortEarly: false });
      expect.unreachable();
    } catch (e) {
      const messages = (e as { inner: { message: string }[] }).inner.map((err) => err.message);
      expect(messages.sort()).toEqual(["emailInvalid", "messageTooShort", "required"]);
    }
  });
});
