import { readFileSync } from "node:fs";
import jsPDF from "jspdf";
import { MdTextRender } from "jspdf-md-renderer";

const botVersion = "0.4.0";
const documentDate = "31/12/2024";

const upright = readFileSync(
  "/usr/local/share/fonts/i/InterTight_VariableFont_wght.ttf",
  { encoding: "latin1" },
);
const italic = readFileSync(
  "/usr/local/share/fonts/i/InterTight_Italic_VariableFont_wght.ttf",
  { encoding: "latin1" },
);

async function genPDF(
  filename: string,
  documentTitle: string,
  documentDate: string,
  disclaimer: string,
  disclaimerText: string,
  rest: string,
) {
  const doc = new jsPDF();

  doc.addFileToVFS("InterTight.ttf", upright);
  doc.addFont("InterTight.ttf", "InterTight", "normal");

  doc.addFileToVFS("InterTight-Italic.ttf", italic);
  doc.addFont("InterTight-Italic.ttf", "InterTight", "italic");

  doc.setFont("InterTight", "normal");
  doc.setTextColor("#C55FFF");
  doc.setFontSize(40);
  doc.text(documentTitle, 20, 20);
  doc.setFontSize(12);
  doc.setTextColor("#444");
  doc.text(documentDate, 20, 30);

  doc.setFontSize(9);
  doc.text(disclaimer.toUpperCase(), 20, 45);
  doc.setFontSize(11);

  await MdTextRender(doc, disclaimerText, {
    page: { margin: { top: 50, right: 30, bottom: 30, left: 20 } },
    font: {
      regular: { name: "InterTight", style: "normal" },
      bold: { name: "InterTight", style: "normal" },
      italic: { name: "InterTight", style: "italic" },
      boldItalic: { name: "InterTight", style: "italic" },
    },
  });

  doc.addPage();

  await MdTextRender(doc, rest, {
    page: { margin: { top: 10, right: 20, bottom: 10, left: 20 } },
    font: {
      regular: { name: "InterTight", style: "normal" },
      bold: { name: "InterTight", style: "normal" },
      italic: { name: "InterTight", style: "italic" },
      boldItalic: { name: "InterTight", style: "italic" },
    },
  });

  const pageHeight = doc.internal.pageSize.getHeight();
  const pageCount = doc.getNumberOfPages();

  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setDrawColor("#C55FFF");
    doc.setLineWidth(0.5);
    doc.line(15, 0, 15, pageHeight);
  }

  doc.save(filename.replace(".md", "") + ".pdf");
}

const privacies = new Bun.Glob("./PrivacyPolicy/*").scanSync({
  onlyFiles: true,
});
const terms = new Bun.Glob("./Terms/*").scanSync({
  onlyFiles: true,
});

for await (const doc of [...privacies, ...terms]) {
  const langCode = doc.split("-")[1]!.split(".")[0]!;
  const mdText = readFileSync(doc, {
    encoding: "utf8",
  });

  const [_variables, text] = mdText.split("---").slice(1);

  if (!_variables || !text) continue;

  const variables = _variables.trim().split("\n");
  const lastUpdated = variables[1]!.split(": ")[1]!;
  const disclaimer = variables[0]!.split(": ")[1]!;

  const body = text.trim().split("\n");
  const documentTitle = body[0]!.replace("# ", "");
  const disclaimerText = body
    .slice(
      1,
      body.findIndex((l) => l.startsWith("## ")),
    )
    .join("\n")
    .replace("$1", "[sokora.org/terms](https://sokora.org/terms)")
    .replace(
      "$2",
      `[sokora.org/privacy?dl=true&language=${langCode}](https://sokora.org/privacy?dl=true&language=${langCode})`,
    )
    .replace(
      "$3",
      ["EN", "UK", "NL"]
        .map((code) => {
          return {
            EN: "English",
            UK: "Ukrainian",
            NL: "Dutch",
          }[code];
        })
        .join(", "),
    );
  const rest = body
    .slice(body.findIndex((l) => l.startsWith("## ")))
    .join("\n")
    .replaceAll(/## [^()\n]+ \(([^()\n]+)\)/g, "## $1")
    .replaceAll(" ()", "");

  await genPDF(
    doc,
    documentTitle,
    `${lastUpdated}: ${documentDate} (v${botVersion})`,
    disclaimer,
    disclaimerText,
    rest,
  );
}
