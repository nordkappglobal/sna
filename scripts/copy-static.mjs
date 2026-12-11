import { copyFile, cp, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

import { courses, coursePath } from "../courses.mjs";
import { renderCoursePage } from "./course-pages.mjs";

const root = resolve(import.meta.dirname, "..");
await mkdir(resolve(root, "dist", "assets"), { recursive: true });
await cp(resolve(root, "assets"), resolve(root, "dist", "assets"), { recursive: true, force: true });

for (const file of [
  "course-page.css",
  "favicon.ico",
  "favicon-32x32.png",
  "favicon-192x192.png",
  "apple-touch-icon.png",
  "og-sna-cca.jpg"
]) {
  await copyFile(resolve(root, file), resolve(root, "dist", file));
}

for (const course of courses) {
  for (const lang of ["vi", "en"]) {
    const directory = resolve(root, "dist", "." + coursePath(course.id, lang));
    await mkdir(directory, { recursive: true });
    await writeFile(resolve(directory, "index.html"), renderCoursePage(course, lang), "utf8");
  }
}
