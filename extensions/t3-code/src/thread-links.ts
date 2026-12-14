/** A thread URL for a desktop with a registered handler. */
export function registeredThreadLink(
  environmentId: string | undefined,
  threadId: string,
): string | null {
  if (!environmentId?.trim() || !threadId.trim()) return null;
  // URL parsers normalize dot-only segments instead of treating them as IDs.
  if ([environmentId, threadId].some((id) => id === "." || id === "..")) {
    return null;
  }
  return `t3code://threads/${encodeURIComponent(environmentId)}/${encodeURIComponent(threadId)}`;
}
