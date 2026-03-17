import { LuaTool } from "lua-cli";
import { z } from "zod";

export class GetEducationSkill implements LuaTool {
  name = "get_education";
  description = `Does Steven has any degree?
    Input empty JSON
  `;

  inputSchema = z.object({});

  async execute(input: z.infer<typeof this.inputSchema>) {
    // Implementation here
    return `Yes, of course. Steven gained Bachelor's Degree in Computer Science from Santa Clara University in 2018.`;
  }
}
