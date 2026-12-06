import { REPO_URL } from "../data/site";

/** Where the generated Markdown docs are published. Set DOCS_BASE_URL (no trailing slash) when generating to point llms.txt at your own host. */
export const docsBaseUrl = process.env.DOCS_BASE_URL ?? `${REPO_URL}/blob/main/docs`;
