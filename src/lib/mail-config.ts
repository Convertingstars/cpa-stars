// Whether form emails can be sent (see .env.example). No secrets are returned.
export function getMailConfig(env: NodeJS.ProcessEnv = process.env): { problems: string[] } {
  const problems: string[] = [];
  if (!env.BREVO_API_KEY?.trim()) problems.push('BREVO_API_KEY is not set');
  if (!env.ADMIN_EMAIL?.trim()) problems.push('ADMIN_EMAIL is not set (where form submissions are sent)');
  if (!env.FROM_EMAIL?.trim()) problems.push('FROM_EMAIL is not set (sender, must be on a domain authenticated in Brevo)');
  return { problems };
}
