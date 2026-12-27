import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
// Fins de ligne normalisées en LF : le même index.html sur toutes les plates-formes (le dépôt est en CRLF sous Windows).
const read = async (path) => (await readFile(join(root, path), "utf8")).replace(/\r\n/g, "\n");
const pages = [
  "accueil",
  "outil",
  "soutenir",
  "groupe",
  "proche",
  "violences",
  "comprendre",
  "securite",
  "bibliographie",
  "recap",
];

let html = await read("index.template.html");
// Polices (titres et texte courant), logo et icône : intégrés en data: URI (aucune requête, aucun changement brusque au chargement).
const dataUri = async (path, type) => `data:${type};base64,${(await readFile(join(root, path))).toString("base64")}`;
// Socle commun (vendor/socle : copie vérifiée, jamais modifiée à la main). Ses polices sont intégrées elles aussi ;
// « block » garde le chargement sans changement brusque de police. Le socle n'a pas d'italique : la nôtre complète.
let socleFontsCss = await read("vendor/socle/polices/polices.css");
for (const [reference, file] of socleFontsCss.matchAll(/url\(\.\/([\w.-]+\.woff2)\)/g)) {
  const uri = await dataUri(`vendor/socle/polices/${file}`, "font/woff2");
  socleFontsCss = socleFontsCss.replace(reference, () => `url("${uri}")`);
}
socleFontsCss = socleFontsCss.replaceAll("font-display: swap", "font-display: block");
const bodyItalicFontUri = await dataUri("assets/fonts/AtkinsonHyperlegibleNext-Italic.subset.woff2", "font/woff2");
const grainUri = await dataUri("assets/grain.png", "image/png");
const logoUri = await dataUri("assets/trimobe-logo-176.jpeg", "image/jpeg");
const faviconUri = await dataUri("assets/trimobe-logo-64.jpeg", "image/jpeg");
// Scripts : un seul <script> classique, dans cet ordre (chacun peut lire les noms définis avant lui).
// tests/unit.spec.cjs charge les mêmes fichiers dans le même ordre.
const scriptFiles = ["core", "data", "workflows", "context-catalog", "decision-diagram", "choice-group", "draft", "selectors", "group", "app"];
// Ordre du socle : jetons, page, relief, relief de nuit ; puis le bleu de Trimobe (vendor/couleurs.css, fabriqué par
// outils/teinte.py du socle) ; la feuille du site ensuite.
const socleFiles = ["socle/jetons", "socle/base", "socle/luxe", "socle/luxe-nuit", "socle/barre", "socle/naviguer", "couleurs"];
const [socleParts, tokensCss, baseCss, pathsCss, componentsCss, socleJs, scriptParts, pageParts] = await Promise.all([
  Promise.all(socleFiles.map((name) => read(`vendor/${name}.css`))),
  read("styles/tokens.css"),
  read("styles/base.css"),
  read("styles/paths.css"),
  read("styles/components.css"),
  // Modules du socle : la barre fixe est mesurée, « Retour » et « i » répondent, l'accueil tient sur un écran. Ici tout
  // est un seul script classique, donc sans « export ».
  Promise.all(["barre", "naviguer", "ecran"].map((name) => read(`vendor/socle/${name}.js`)))
    .then((modules) => modules.join("\n").replaceAll("export function", "function")),
  Promise.all(scriptFiles.map((name) => read(`scripts/${name}.js`))),
  Promise.all(pages.map((name) => read(`pages/${name}.html`))),
]);
const pageHtml = pageParts.join("");
// Les commentaires des feuilles de style (≈ 29 Ko) restent dans les sources ; le fichier livré n'en garde que ceux qui commencent par « /*! »
// (la mention de licence de la police). Aucune chaîne CSS du projet ne contient « /* ».
const stripCssComments = (css) => css
  .replace(/\/\*(?!!)[\s\S]*?\*\//g, "")
  .replace(/^[ \t]+$/gm, "")
  .replace(/\n{3,}/g, "\n\n");
const allCss = stripCssComments(`${socleFontsCss}\n${socleParts.join("\n")}\n${tokensCss}\n${baseCss}\n${pathsCss}\n${componentsCss}`)
  .replace("__ATKINSON_ITALIC_WOFF2__", bodyItalicFontUri)
  .replace("__GRAIN_PNG__", grainUri);
html = html.replace(
  "<!-- STYLES -->",
  () => `<style>\n${allCss}    </style>`,
);
html = html.replace(
  "<!-- PAGES -->",
  () => pageHtml,
);
html = html.replace(
  "<!-- SCRIPT -->",
  () => `<script>\n      "use strict";\n${socleJs}\n${scriptParts.join("\n")}    </script>`,
);
html = html.replaceAll("__LOGO_DATA_URI__", logoUri).replaceAll("__FAVICON_DATA_URI__", faviconUri);
// Typographie : une flèche ne reste jamais seule en début de ligne (espace insécable avant « → » et « ↗ », après « ← »).
html = html.replace(/ ([→↗])/g, " $1").replace(/([←]) /g, "$1 ");
if (/url\(\.\/|__ATKINSON_ITALIC_WOFF2__|__LOGO_DATA_URI__|__FAVICON_DATA_URI__/.test(html)) throw new Error("Une ressource intégrée n'a pas été insérée.");
if (html.includes("<!-- STYLES -->") || html.includes("<!-- PAGES -->") || html.includes("<!-- SCRIPT -->")) {
  throw new Error("Un emplacement du modèle n'a pas été rempli.");
}
await writeFile(join(root, "index.html"), html);
console.log("index.html généré à partir des modules.");
