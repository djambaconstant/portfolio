import { ImageResponse } from "next/og";

export const runtime = "edge";

/** Image de partage (LinkedIn, WhatsApp, X) générée pour chaque page. */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get("title") ?? "Djamba Constant Foksouna").slice(0, 110);
  const fr = searchParams.get("locale") !== "en";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#1b2470", color: "#fff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 18, background: "#e7a956", color: "#1b2470", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, fontWeight: 700 }}>CF</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 30, fontWeight: 700 }}>Djamba Constant Foksouna</span>
            <span style={{ fontSize: 22, color: "#c3c8ff" }}>{fr ? "Data Scientist · Consultant IA · Djamba Group" : "Data Scientist · AI Consultant · Djamba Group"}</span>
          </div>
        </div>
        <div style={{ fontSize: 62, fontWeight: 700, lineHeight: 1.15, display: "flex" }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#c3c8ff" }}>
          <span>Data & BI · {fr ? "Conseil IA" : "AI consulting"} · Web · {fr ? "Automatisation" : "Automation"}</span>
          <span style={{ color: "#e7a956" }}>Abidjan</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
