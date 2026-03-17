import { LuaTool } from "lua-cli";
import { z } from "zod";

const experiences = {
  2023: `Senior Software Engineer @ Candy Digital | Oct 2023 - Feb 2026
      • Enhanced team productivity by 40% by implementing a feature flag-based development process with LaunchDarkly.
      • Developed backend APIs in Python and Nest.js to provide APIs that integrated smoothly with front-end applications.
      • Created a digital asset marketplace using React.js, TypeScript, Next.js, TailwindCSS, and Context API to improve user
      interface and experience.
      • Facilitated cross-team collaboration, ensuring effective communication between the in-house team and external
      partner companies.
    `,
  2021: `Senior Software Engineer @ Mural| Jan 2021 - Oct 2023
      • Facilitated the transition of a legacy frontend codebase to an updated technology stack, optimizing backend API
      integration and halving the number of API calls required.
      • Provided mentorship to junior frontend engineers, improving code review processes and contributing to a 40% decrease
      in software bugs.
      • Worked closely with UX/UI designers to accurately translate intricate design specifications into functional, visually
      appealing user interfaces.
      • Upheld brand continuity and a smooth user experience by ensuring interface consistency across various components
      of the platform.
    `,
  2018: `Full Stack Engineer @ Advanced Blockchain | Oct 2018 - Jan 2021
      • Implemented decentralized application (DApp) interfaces utilizing React.js, TypeScript, and Next.js, enhancing user
      interaction with smart contracts and blockchain functionalities.
      • Integrated blockchain technologies into front-end platforms, employing Web3.js and Ethers.js for seamless Defi
      project deployments.
      • Developed blockchain indexing microservices, enabling real-time updates to cloud databases in response to blockchain
      event triggers.
    `,
  2024: `Founding Engineer @ Resolutionise AI | Oct 2023 - Feb 2024
    • Developed an AI-based dispute resolution platform, employing technologies such as React.js, Python, and PostgreSQL
    to improve user experience and functionality.
    • Integrated OpenAI's GPT models to enhance the platform's natural language processing and decision-making
    capabilities.
    • Managed the full lifecycle of the platform's implementation, from architectural design to deployment, resulting in a
    streamlined dispute resolution process.
  `,
};

export class GetExperiencesTool implements LuaTool {
  name = "get_experiences";
  description = `See where Steven has spent his last 8 years
    Input JSON {"year": 2018 ~ 2026}
  `;

  inputSchema = z.object({
    year: z.number().min(2018).max(2026),
  });

  async execute(input: z.infer<typeof this.inputSchema>) {
    const { year } = input;
    if (year >= 2025) {
      return experiences[2023];
    } else if (year >= 2024) {
      return `${experiences["2024"]}\n${experiences[2023]}`;
    } else if (year >= 2023) {
      return experiences[2023];
    } else if (year >= 2021) {
      return experiences[2021];
    } else if (year >= 2018) {
      return experiences[2018];
    } else {
      return `He might had been writing C++ code or hustling to get his Bachelor's degree.`;
    }
  }
}
