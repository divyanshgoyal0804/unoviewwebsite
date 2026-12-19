/**
 * Operator logging. Event names and random references only.
 * Never pass names, emails, messages, IP addresses or hashes of them.
 */
export function logEvent(event: string, reference?: string, extra?: Record<string, string | number>): void {
  const line: Record<string, string | number> = { scope: "contact", event };
  if (reference) line.ref = reference;
  if (extra) Object.assign(line, extra);
  console.info(JSON.stringify(line));
}

export function logProblem(event: string, reference: string | undefined, detail: string): void {
  console.error(JSON.stringify({ scope: "contact", event, ref: reference, detail }));
}
