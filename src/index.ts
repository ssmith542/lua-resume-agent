import { LuaAgent, LuaSkill } from "lua-cli";
import { GetSummaryTool } from "./tools/get_summary";
import { GetSkillsTool } from "./tools/get_skills";
import { GetExperiencesTool } from "./tools/get_experiences";
import { GetEducationSkill } from "./tools/get_education";

const resumeSkill = new LuaSkill({
  name: "resume - skill",
  description: "Ask what you want to know about me",
  context: `Detailed instructions for when to use these tools.

  - Use get_summary_tool when user wants to see my resume summary
  - Use get_skills_tool when user wants to see my resume summary
  - Use get_experiences_tool when user wants to see my career experiences
  - Use get_education_tool when user wants to see my education level`,
  tools: [
    new GetSummaryTool(),
    new GetSkillsTool(),
    new GetExperiencesTool(),
    new GetEducationSkill(),
  ],
});

const agent = new LuaAgent({
  name: "resume-agent", // Set during lua init
  persona: `Placeholder persona`, // Set during lua init

  // Add your skills here
  //   skills: [summarySkill, skillsSkill, experiencesSkill, educationSkill],
  skills: [resumeSkill],

  // Optional: Add webhooks for external integrations
  // webhooks: [],

  // Optional: Add scheduled jobs
  // jobs: [],

  // Optional: Add message preprocessors
  // preProcessors: [],

  // Optional: Add response postprocessors
  // postProcessors: [],
});

async function main() {
  // Your agent is ready!
  //
  // Next steps:
  // 1. Create your first skill with tools
  // 2. Run `lua test` to test tools interactively
  // 3. Run `lua chat` to chat with your agent
  // 4. Run `lua push` to deploy
}

main().catch(console.error);
