"use server";

export type QuotePayload = {
    name: string;
    email: string;
    phone: string;
    service: string;
    details: string;
};

export type QuoteResult =
    | { ok: true }
    | { ok: false; error: string };

/**
 * Server Action para recibir solicitudes de cotizacion de TransLogic AI.
 *
 * Para conectar un proveedor real de email (Resend, SendGrid, SMTP) basta con:
 *   1. Instalar el SDK: npm install resend
 *   2. Agregar RESEND_API_KEY al archivo .env.local
 *   3. Descomentar el bloque de Resend abajo y eliminar el log de desarrollo.
 */
export async function submitQuote(payload: QuotePayload): Promise<QuoteResult> {
    const { name, email, phone, service, details } = payload;

    // Validacion defensiva en servidor
    if (!name.trim() || !service || details.trim().length < 20) {
        return { ok: false, error: "Datos incompletos." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { ok: false, error: "Correo invalido." };
    }
    if (!/^\+?[0-9\s-]{7,15}$/.test(phone)) {
        return { ok: false, error: "Telefono invalido." };
    }

    // === PRODUCCION: descomentar y configurar RESEND_API_KEY ==================
    // import { Resend } from "resend";
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //     from: "cotizaciones@translogic-ai.com",
    //     to: "contacto@translogic-ai.com",
    //     subject: `Nueva cotizacion de ${name} - ${service}`,
    //     text: `Nombre: ${name}\nEmail: ${email}\nTelefono: ${phone}\nServicio: ${service}\n\nDetalle:\n${details}`,
    // });
    // =========================================================================

    // DEV: log local mientras no haya proveedor configurado
    console.log("[TransLogic AI] Nueva cotizacion recibida:", {
        name,
        email,
        phone,
        service,
        details,
        ts: new Date().toISOString(),
    });

    return { ok: true };
}
