/**
 * Overrides shared by the profiles shown to Indian corporates. They present
 * all side work as plain "projects", so nothing reads as moonlighting.
 */

// Replacements for project descriptions worded as work done for someone else.
const PROJECT_DESCRIPTIONS: Record<string, string> = {
  afm: `AFM is a coaching organisation that specialized in Forex-trading.

          Built several AI-powered automation workflows to support lead generation, outreach, SEO-driven content updates, and customer support using n8n and LLMs.`,
  "disability-dynamics": `Disability Dynamics is independent living space provider for specially abled people.

          Designed and developed an accessibility-first and SEO optimized marketing page which is optimized for higher conversion rates and special focus on clarity, compliance, and real-world usability.`,
  "yash-bikes": `Yash Bikes is a hyperlocal bike rental company based in Pune.

          Built a custom marketing platform which boosted online sales and service bookings through a single, streamlined system.`,
};

type NavLink = { readonly label: string; readonly href: string };
type Project = { readonly id: string; readonly description: string };

/** Sections shared by every profile that the Indian corporate variants reword. */
type SharedContent<P extends Project> = {
  clientProjects: { readonly items: readonly P[] };
  contact: object;
};

/** Corporate wording for the projects page, contact page and navigation. */
export function toCorporate<P extends Project>(
  shared: SharedContent<P>,
  navigation: readonly NavLink[],
) {
  return {
    clientProjects: {
      ...shared.clientProjects,
      title: "Projects.",
      items: shared.clientProjects.items.map((project) => ({
        ...project,
        description: PROJECT_DESCRIPTIONS[project.id] ?? project.description,
      })),
    },
    contact: {
      ...shared.contact,
      subline2: "Available for ambitious projects and full-time opportunities.",
    },
    navigation: navigation.map((link) =>
      link.href === "/projects" ? { ...link, label: "Projects" } : link,
    ),
  };
}
