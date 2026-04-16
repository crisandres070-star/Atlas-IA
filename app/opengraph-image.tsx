import { ImageResponse } from "next/og";

export const size = {
    width: 1200,
    height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
    const interBold = await fetch(
        new URL(
            "https://unpkg.com/@fontsource/inter/files/inter-latin-700-normal.woff"
        )
    ).then((r) => r.arrayBuffer());

    return new ImageResponse(
        (
            <div
                style={{
                    display: "flex",
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    background: "#0A0A0B",
                    color: "#FFFFFF",
                    fontFamily: "Inter",
                    overflow: "hidden",
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        backgroundImage: "radial-gradient(circle, #ffffff08 1px, transparent 1px)",
                        backgroundSize: "32px 32px",
                    }}
                />

                <div
                    style={{
                        position: "absolute",
                        top: -100,
                        left: -100,
                        width: 600,
                        height: 600,
                        borderRadius: "50%",
                        background: "radial-gradient(circle, #6C63FF18 0%, transparent 70%)",
                    }}
                />

                <div
                    style={{
                        position: "absolute",
                        right: 60,
                        top: 60,
                        width: 320,
                        height: 200,
                        borderRadius: 16,
                        border: "1px solid #ffffff10",
                        background: "#ffffff05",
                        display: "flex",
                        flexDirection: "column",
                        padding: 24,
                        gap: 12,
                    }}
                >
                    <div
                        style={{
                            width: "80%",
                            height: 8,
                            borderRadius: 4,
                            background: "#ffffff10",
                        }}
                    />
                    <div
                        style={{
                            width: "60%",
                            height: 8,
                            borderRadius: 4,
                            background: "#6C63FF30",
                        }}
                    />
                    <div
                        style={{
                            width: "40%",
                            height: 8,
                            borderRadius: 4,
                            background: "#ffffff10",
                        }}
                    />
                </div>

                <div
                    style={{
                        position: "relative",
                        zIndex: 1,
                        display: "flex",
                        flexDirection: "column",
                        padding: 80,
                        width: "100%",
                        height: "100%",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            alignSelf: "flex-start",
                            borderRadius: 100,
                            padding: "8px 20px",
                            fontSize: 18,
                            marginBottom: 32,
                            color: "#A09CF7",
                            border: "1px solid #6C63FF40",
                            background: "#6C63FF15",
                        }}
                    >
                        Agencia Tech · Chile 🇨🇱
                    </div>

                    <div
                        style={{
                            fontSize: 96,
                            fontWeight: 800,
                            letterSpacing: -3,
                            marginBottom: 16,
                            lineHeight: 1,
                        }}
                    >
                        Atlas IA
                    </div>

                    <div
                        style={{
                            fontSize: 28,
                            color: "#888896",
                            fontWeight: 400,
                            maxWidth: 700,
                            lineHeight: 1.4,
                            marginBottom: 48,
                        }}
                    >
                        Desarrollo web, software e IA para empresas que quieren crecer
                    </div>

                    <div
                        style={{
                            width: 60,
                            height: 2,
                            background: "#6C63FF",
                            marginBottom: 48,
                        }}
                    />

                    <div
                        style={{
                            display: "flex",
                            gap: 48,
                        }}
                    >
                        <div style={{ display: "flex", flexDirection: "column" }}>
                            <div style={{ fontSize: 22, fontWeight: 700, color: "#FFFFFF" }}>+30 Proyectos</div>
                            <div style={{ fontSize: 16, color: "#888896" }}>Resultados reales</div>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column" }}>
                            <div style={{ fontSize: 22, fontWeight: 700, color: "#FFFFFF" }}>100% Satisfacción</div>
                            <div style={{ fontSize: 16, color: "#888896" }}>Clientes satisfechos</div>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column" }}>
                            <div style={{ fontSize: 22, fontWeight: 700, color: "#FFFFFF" }}>Chile 🇨🇱</div>
                            <div style={{ fontSize: 16, color: "#888896" }}>Base de operación</div>
                        </div>
                    </div>

                    <div
                        style={{
                            position: "absolute",
                            right: 80,
                            bottom: 60,
                            borderRadius: 100,
                            padding: "12px 28px",
                            fontSize: 20,
                            fontWeight: 600,
                            background: "#6C63FF",
                            color: "#FFFFFF",
                        }}
                    >
                        atlasia.cl
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
            fonts: [{ name: "Inter", data: interBold, weight: 700 }],
        }
    );
}
