import { Hono } from "hono";

const app = new Hono<{ Bindings: Env }>();

app.post("/api/contact", async (c) => {
  try {
    const body = await c.req.json();
    const { name, mobile, email, service, message } = body;

    if (!name || !mobile || !email || !service || !message) {
      return c.json({ success: false, error: "All fields are required" }, 400);
    }

    // Call the Cloudflare binding email service
    await (c.env.EMAILS as any).send({
      to: "hr@jayambeitsolution.info",
      subject: `New Contact Lead: ${name} (${service})`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #1e293b; background-color: #f4f6f9; border-radius: 10px;">
          <h2 style="color: #142847; margin-bottom: 20px; border-bottom: 2px solid #f27022; padding-bottom: 10px;">New Contact Lead</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Mobile:</strong> ${mobile}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Service Required:</strong> ${service}</p>
          <div style="margin-top: 20px; padding: 15px; background-color: #ffffff; border-left: 4px solid #f27022; border-radius: 4px;">
            <p style="margin: 0; font-weight: bold;">Message Details:</p>
            <p style="margin: 5px 0 0 0; line-height: 1.5;">${message}</p>
          </div>
        </div>
      `,
    });

    return c.json({ success: true });
  } catch (err: any) {
    return c.json({ success: false, error: err.message || "Failed to send email" }, 500);
  }
});

export default app;
