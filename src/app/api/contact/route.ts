export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
    };

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const message = (body.message ?? "").trim();

    if (name.length < 2) {
      return Response.json({ error: "Name is too short." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: "That email looks sus." }, { status: 400 });
    }
    if (message.length < 5) {
      return Response.json({ error: "Give us a bit more to work with." }, { status: 400 });
    }

    // In a real app this would send an email or store in a DB.
    // For now we just acknowledge receipt.
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Server hiccup. Try again." }, { status: 500 });
  }
}
