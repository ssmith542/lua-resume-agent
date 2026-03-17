import { LuaTool } from "lua-cli";
import { z } from "zod";

const skills = {
  frontend:
    "React.js, TypeScript, Next.js, TailwindCSS, Shadcn UI, JavaScript, Vue.js",
  backend: "Node.js, Nest.js, Express.js, Python, Django, Flask, Golang",
  interests: "Machine Learning, AI, GPT, Vibe Coding, AI Agents",
  devops: "AWS, Kubernetes, Docker",
};

export class GetSkillsTool implements LuaTool {
  name = "get_skills";
  description = `See what Steven can do
    Input JSON {"field": "frontend" | "backend" | "interests" | "devops"}
  `;

  inputSchema = z.object({
    field: z.enum(["frontend", "backend"]).optional().default("frontend"),
  });

  async execute(input: z.infer<typeof this.inputSchema>) {
    const { field } = input;
    // Implementation here
    return skills[field];
  }
}
