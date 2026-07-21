import { createInquiry } from "@/lib/data/inquiries";
import { isHoneypotFilled, validateInquiry } from "@/lib/validation";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { message: "Nieprawidłowy format danych." },
      { status: 400 },
    );
  }

  // Bot widzi sukces, ale jego wiadomość nie trafia do bazy.
  if (isHoneypotFilled(payload)) {
    return Response.json({ message: "Dziękuję za wiadomość." }, { status: 201 });
  }

  const validation = validateInquiry(payload);

  if (!validation.ok) {
    return Response.json({ message: validation.message }, { status: 422 });
  }

  try {
    await createInquiry({
      id: crypto.randomUUID(),
      ...validation.data,
    });

    return Response.json(
      { message: "Dziękuję! Odpowiem tak szybko, jak to możliwe." },
      { status: 201 },
    );
  } catch (error) {
    console.error("Failed to save inquiry", error);
    return Response.json(
      { message: "Nie udało się zapisać wiadomości. Spróbuj ponownie później." },
      { status: 500 },
    );
  }
}
