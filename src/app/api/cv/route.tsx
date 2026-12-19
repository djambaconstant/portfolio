import { Document, Font, Page, StyleSheet, Text, View, Link, Image, renderToBuffer } from "@react-pdf/renderer";
import path from "node:path";
import { readFile } from "node:fs/promises";
import { buildCv, type Cv } from "@/lib/cv";
import { isLocale } from "@/lib/i18n";

export const runtime = "nodejs";

// Pas de césure automatique des mots (« Supabase », « Matplotlib »).
Font.registerHyphenationCallback((word) => [word]);

const brand = "#2f3bc4", accent = "#9a5b12", muted = "#4b5568";
const s = StyleSheet.create({
  page: { padding: 28, fontSize: 8.8, fontFamily: "Helvetica", color: "#0f172a", lineHeight: 1.4 },
  head: { flexDirection: "row", gap: 14, alignItems: "center", borderBottom: `2pt solid ${brand}`, paddingBottom: 12, marginBottom: 12 },
  photo: { width: 62, height: 78, borderRadius: 6, objectFit: "cover" },
  name: { fontSize: 19, fontFamily: "Helvetica-Bold", lineHeight: 1.2, marginBottom: 3 },
  title: { fontSize: 10.5, color: brand, lineHeight: 1.2 },
  contact: { fontSize: 8.5, color: muted, marginTop: 4 },
  cols: { flexDirection: "row", gap: 18 },
  main: { flex: 1.7 },
  side: { flex: 1 },
  h2: { fontSize: 10, fontFamily: "Helvetica-Bold", color: accent, textTransform: "uppercase", marginTop: 8, marginBottom: 4 },
  item: { marginBottom: 4 },
  bold: { fontFamily: "Helvetica-Bold" },
  small: { fontSize: 8.5, color: muted },
});

function CvDoc({ cv, photo }: { cv: Cv; photo: Buffer }) {
  return (
    <Document title={`CV — ${cv.name}`} author={cv.name} subject={cv.title}>
      <Page size="A4" style={s.page}>
        <View style={s.head}>
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <Image src={{ data: photo, format: "jpg" }} style={s.photo} />
          <View style={{ flex: 1 }}>
            <Text style={s.name}>{cv.name}</Text>
            <Text style={s.title}>{cv.title}</Text>
            <Text style={s.contact}>{cv.contact.join("  ·  ")}</Text>
          </View>
        </View>
        <Text>{cv.summary}</Text>
        <Text style={{ marginTop: 4 }}><Text style={s.bold}>{cv.labels.seeking} : </Text>{cv.seeking}</Text>
        <View style={s.cols}>
          <View style={s.main}>
            <Text style={s.h2}>{cv.labels.experience}</Text>
            {cv.experience.map((e) => (
              <View key={e.title} style={s.item}>
                <Text><Text style={s.bold}>{e.title}</Text> — {e.org}</Text>
                <Text style={s.small}>{e.period}</Text>
                {e.points.map((p) => <Text key={p}>• {p}</Text>)}
              </View>
            ))}
            <Text style={s.h2}>{cv.labels.projects}</Text>
            {cv.projects.map((p) => (
              <View key={p.title} style={s.item}>
                <Text style={s.bold}>{p.title}</Text>
                <Text>{p.summary}</Text>
                {p.metrics ? <Text style={s.small}>{p.metrics}</Text> : null}
                {p.url ? <Link src={p.url} style={{ fontSize: 8.5, color: brand }}>{p.url.replace("https://", "")}</Link> : null}
              </View>
            ))}
            <Text style={s.h2}>{cv.labels.education}</Text>
            {cv.education.map((e) => (
              <View key={e.title} style={s.item}><Text><Text style={s.bold}>{e.title}</Text> — {e.org}</Text><Text style={s.small}>{e.period}</Text></View>
            ))}
          </View>
          <View style={s.side}>
            <Text style={s.h2}>{cv.labels.skills}</Text>
            {cv.skills.map((g) => (
              <View key={g.group} style={s.item}><Text style={s.bold}>{g.group}</Text><Text>{g.items}</Text></View>
            ))}
            <Text style={s.h2}>{cv.labels.certifications}</Text>
            {cv.certifications.map((c) => (
              <Text key={c.title} style={{ marginBottom: 2 }}>{c.title} <Text style={s.small}>— {c.org}, {c.period}</Text></Text>
            ))}
            <Text style={s.h2}>{cv.labels.languages}</Text>
            <Text>{cv.languages}</Text>
            <Text style={s.h2}>{cv.labels.soft}</Text>
            {cv.soft.map((x) => <Text key={x}>• {x}</Text>)}
          </View>
        </View>
      </Page>
    </Document>
  );
}

export async function GET(req: Request) {
  const lang = new URL(req.url).searchParams.get("lang") ?? "fr";
  const locale = isLocale(lang) ? lang : "fr";
  const cv = await buildCv(locale);
  const photo = await readFile(path.join(process.cwd(), "public", "images", "constant-foksouna-cv.jpg"));
  const buf = await renderToBuffer(<CvDoc cv={cv} photo={photo} />);
  const file = locale === "fr" ? "CV-Djamba-Constant-Foksouna-FR.pdf" : "Resume-Djamba-Constant-Foksouna-EN.pdf";
  return new Response(new Uint8Array(buf), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": `inline; filename="${file}"`, "Cache-Control": "public, max-age=300" },
  });
}
