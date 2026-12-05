// What llms.txt tells AI agents first. This is build-time data: the build publishes an
// entry only when it is true of NeoPBX today.

export interface AgentTool {
	id: string;
	/** The name as llms.txt will show it */
	name: string;
	/** One sentence on what it does, for llms.txt */
	summary: string;
	/**
	 * false until the tool ships. The build leaves an unavailable tool out of every
	 * published file, and refuses an available one without a docs page.
	 */
	available: boolean;
	/** The docs page that documents the tool, without .md; required once available */
	docs?: string;
}

/**
 * The tools for agents, such as API tokens, a JSON description of the command line or an
 * MCP server. NeoPBX has none yet. Add an entry with `available: false` while a tool is
 * being built: its name then may not appear anywhere in the built site. Once it ships,
 * fill in `summary` and `docs` and set `available` to true; the "For AI agents" section
 * of llms.txt then lists it.
 */
export const AGENT_TOOLS: AgentTool[] = [];
