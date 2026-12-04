// GERA assets/main.work.js (o script da /work/) a partir de src/assets/main.js, a cada build.
// Não edite o resultado: mude src/assets/main.js. Os trechos entre
//   // @work-strip:start   e   // @work-strip:end
// (formulário, e-mail de contato, link externo dos projetos) ficam fora da /work/.
import { readFileSync } from "node:fs";

const SOURCE = "src/assets/main.js";

export function stripForWork(code) {
  const starts = (code.match(/@work-strip:start/g) || []).length;
  const ends = (code.match(/@work-strip:end/g) || []).length;
  if (starts !== ends) {
    throw new Error(`${SOURCE}: ${starts} "@work-strip:start" para ${ends} "@work-strip:end"`);
  }
  return code.replace(/^[ \t]*\/\/ @work-strip:start[^\n]*\n[\s\S]*?^[ \t]*\/\/ @work-strip:end[^\n]*\n/gm, "");
}

export default class {
  data() {
    return { permalink: "assets/main.work.js", eleventyExcludeFromCollections: true };
  }
  render() {
    return (
      "/* Gerado automaticamente a partir de src/assets/main.js para a /work/. Não edite aqui. */\n" +
      stripForWork(readFileSync(SOURCE, "utf8"))
    );
  }
}
