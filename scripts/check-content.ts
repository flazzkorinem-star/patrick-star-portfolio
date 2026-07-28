import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { validateContent } from "./content-rules";

const deploy = process.argv.includes("--deploy");
const errors = validateContent({ profile, projects, deploy });

if (errors.length > 0) {
  console.error(`${deploy ? "正式部署" : "本地"}内容检查失败：`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`${deploy ? "正式部署" : "本地"}内容检查通过。`);
