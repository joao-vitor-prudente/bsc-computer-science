import { $ } from "bun";

await $`rm -rf dist`;

await Bun.build({
  entrypoints: ["./src/main.ts"],
  outdir: "./dist",
  target: "browser",
});

await Bun.write("./dist/index.html", (await Bun.file("./index.html").text()).replace("./src/main.ts", "./main.js"));
