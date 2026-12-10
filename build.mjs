import { createHash } from "node:crypto";
import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Publish the same static routes. Keep the editable CSS and scripts separate in source.
const output = "dist";
mkdirSync(join(output, "compiled"), { recursive: true });
cpSync("assets", join(output, "assets"), { recursive: true });

function localText(url) {
  return readFileSync(url.split("?")[0], "utf8");
}

for (const file of readdirSync(".")) {
  if (/\.(css|js)$/.test(file)) cpSync(file, join(output, file));
  if (!file.endsWith(".html")) continue;
  let html = localText(file);
  html = html.replace(/<link rel="stylesheet" href="(\.\/[^"]+)" \/>/g, (_, url) => {
    // All local url() references in these stylesheets are page-relative or fragment IDs.
    return "<style>\n" + localText(url) + "\n</style>";
  });
  html = html.replace(/<script src="(\.\/mobile-viewport\.js[^"]*)"><\/script>/, (_, url) =>
    "<script>\n" + localText(url) + "\n</script>");
  if (file !== "index.html") {
    html = html.replace(/<script src="(\.\/[^"]+)"><\/script>/g, (_, url) =>
      "<script>\n" + localText(url) + "\n</script>");
  }
  const deferred = [...html.matchAll(/<script defer src="(\.\/[^"]+)"><\/script>/g)];
  if (deferred.length) {
    const code = deferred.map(match => localText(match[1])).join("\n;\n");
    const hash = createHash("sha256").update(code).digest("hex").slice(0, 16);
    const name = "compiled/" + hash + ".js";
    writeFileSync(join(output, name), code);
    html = html.replace(deferred[0][0], '<script defer src="./' + name + '"></script>');
    for (const match of deferred.slice(1)) html = html.replace(match[0], "");
  }
  if (file === "seal.html") {
    const revisions = new Map();
    html = html.replace(/\.\/assets\/seal\/animated\/[a-z-]+\.webp/g, path => {
      if (!revisions.has(path)) {
        revisions.set(path, createHash("sha256").update(readFileSync(path)).digest("hex").slice(0, 12));
      }
      return path + "?rev=" + revisions.get(path);
    });
  }
  writeFileSync(join(output, file), html);
}
