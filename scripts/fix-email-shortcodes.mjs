// MJML escapes quotes inside attributes, e.g. href="mailto:[field id=&quot;email&quot;]".
// Elementor only recognises [field id="email"], so put the real quotes back.
import { readFileSync, writeFileSync } from "node:fs";

for (const file of ["email-templates/client.html", "email-templates/customer.html"]) {
  const html = readFileSync(file, "utf8");
  writeFileSync(file, html.replace(/\[field id=&quot;(\w+)&quot;\]/g, '[field id="$1"]'));
}
