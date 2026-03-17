import { LuaTool } from "lua-cli";
import { z } from "zod";

export class GetSummaryTool implements LuaTool {
  name = "get_summary";
  description = `Get Steven's Summary
    Input empty JSON
  `;

  inputSchema = z.object({});

  async execute(input: z.infer<typeof this.inputSchema>) {
    // Implementation here
    return `Senior Software Engineer with 6 years of experience specializing in front-end and back-end development, currently seeking a senior role. Proven track record in enhancing productivity and user experience, with expertise in React.js, Python, and Nest.js. Strong leadership in cross-team collaboration and mentoring, contributing to significant improvements in code quality and team efficiency`;
  }
}
