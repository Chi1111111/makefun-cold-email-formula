// Cold Email Formula Any Sales Team Can Send
// A reusable, copy-paste-ready formula with subject variants and a follow-up.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const entry = `Subject options:
1. Quick idea for {{company}}'s {{goal}}
2. {{first_name}}, saw {{trigger}} — one thought
3. Worth a look? {{specific_result}} for {{team}}

Hi {{first_name}},

Noticed {{specific_observation}} at {{company}}. Teams in that spot often struggle with {{pain_point}}, so we built {{product}} to {{main_benefit}} without {{common_objection}}.

{{similar_company}} used it to {{measurable_result}} in {{timeframe}}.

Open to a 15-minute look at how it could work for {{company}}? If timing is off, I can send a two-page summary instead.

Thanks,
{{sender_name}} | {{role}}, {{company_name}}
P.S. Not relevant? Reply "no thanks" and I will close the loop.

Follow-up (3 days later):
Hi {{first_name}} — floating this up once. Would {{benefit}} be useful this quarter, or should I check back in {{later_month}}?`;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = path.join(outputDir, "entry.txt");

await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, entry + "\n", "utf8");

const saved = await readFile(outputPath, "utf8");
if (saved !== entry + "\n") {
  throw new Error("entry.txt does not match the intended entry");
}
if (entry.length > 1000) {
  throw new Error("entry exceeds the 1000-character limit");
}
if (!entry.includes("{{first_name}}") || !entry.includes("Follow-up")) {
  throw new Error("entry must keep its placeholders and follow-up");
}

console.log(entry);
console.log(`Characters: ${entry.length}`);
