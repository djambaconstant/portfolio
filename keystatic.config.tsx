import { config, collection, fields } from "@keystatic/core";

const bi = (label: string, multiline = true) =>
  fields.object(
    {
      fr: fields.text({ label: `${label} (FR)`, multiline }),
      en: fields.text({ label: `${label} (EN)`, multiline }),
    },
    { label }
  );

const repo = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO as `${string}/${string}` | undefined;

const toolOptions = [
  ["python", "Python"], ["pandas", "pandas · NumPy"], ["scikit-learn", "scikit-learn"], ["matplotlib", "Matplotlib · Seaborn"],
  ["sql", "SQL"], ["r", "R"], ["sqlite", "SQLite"], ["postgresql", "PostgreSQL"], ["mysql", "MySQL"], ["sql-server", "SQL Server"],
  ["supabase", "Supabase"], ["power-bi", "Power BI"], ["dax", "DAX"], ["tableau", "Tableau"], ["excel", "Excel"],
  ["statistics", "Statistiques"], ["machine-learning", "Machine Learning"], ["react", "React"], ["nextjs", "Next.js"],
  ["typescript", "TypeScript"], ["html-css", "HTML/CSS"], ["n8n", "n8n"], ["ai", "IA / LLM"], ["git", "Git"], ["jupyter", "Jupyter"],
].map(([value, label]) => ({ value, label }));

export default config({
  storage: repo ? { kind: "github", repo } : { kind: "local" },
  ui: { brand: { name: "Portfolio Constant" } },
  collections: {
    projects: collection({
      label: "Projets",
      slugField: "slug",
      path: "content/projects/*",
      format: { data: "json" },
      schema: {
        slug: fields.slug({ name: { label: "Identifiant URL (ex. cacao-cote-ivoire)" } }),
        title: bi("Titre", false),
        summary: bi("Résumé (1-2 phrases)"),
        published: fields.checkbox({ label: "Publié (visible sur le site)", defaultValue: true }),
        inProgress: fields.checkbox({ label: "Étude de cas en préparation", defaultValue: false }),
        featured: fields.checkbox({ label: "Projet phare (accueil)", defaultValue: false }),
        order: fields.integer({ label: "Ordre d'affichage", defaultValue: 10 }),
        year: fields.text({ label: "Année" }),
        domain: fields.select({
          label: "Domaine",
          options: [
            { label: "Finance", value: "finance" },
            { label: "Agriculture", value: "agriculture" },
            { label: "Bourse", value: "bourse" },
            { label: "Web", value: "web" },
            { label: "IA", value: "ia" },
          ],
          defaultValue: "finance",
        }),
        tools: fields.multiselect({ label: "Outils", options: toolOptions }),
        cover: fields.image({ label: "Image de couverture (capture réelle)", directory: "public/images/projects", publicPath: "/images/projects/" }),
        coverAlt: bi("Texte alternatif de l'image", false),
        metrics: fields.array(
          fields.object({ value: fields.text({ label: "Valeur (ex. 98,4 %)" }), label: bi("Libellé", false) }),
          { label: "Chiffres clés", itemLabel: (p) => p.fields.value.value }
        ),
        links: fields.object(
          {
            repo: fields.url({ label: "Dépôt GitHub" }),
            demo: fields.url({ label: "Démo / tableau de bord publié" }),
            report: fields.url({ label: "Rapport PDF" }),
            notebook: fields.url({ label: "Notebook (Colab / nbviewer)" }),
            embed: fields.url({ label: "URL à intégrer en iframe (Power BI publié, Streamlit…)" }),
          },
          { label: "Liens" }
        ),
        context: bi("1. Contexte et question métier"),
        data: bi("2. Données utilisées (source, volume, période)"),
        method: bi("3. Méthode et outils"),
        result: bi("4. Résultat chiffré et décision permise"),
        improve: bi("6. Ce que j'améliorerais"),
      },
    }),
    testimonials: collection({
      label: "Témoignages",
      slugField: "name",
      path: "content/testimonials/*",
      format: { data: "json" },
      schema: {
        name: fields.slug({ name: { label: "Nom" } }),
        role: bi("Fonction et entreprise", false),
        photo: fields.image({ label: "Photo", directory: "public/images/testimonials", publicPath: "/images/testimonials/" }),
        quote: bi("Témoignage"),
        consent: fields.checkbox({ label: "Accord écrit obtenu (obligatoire pour publier)", defaultValue: false }),
      },
    }),
  },
});
