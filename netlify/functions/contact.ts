import { handleContactSubmission } from '../../server/contact.ts';

export default async (req: Request): Promise<Response> => {
  if (req.method !== 'POST') {
    return Response.json(
      { error: 'Method not allowed.' },
      { status: 405, headers: { Allow: 'POST' } }
    );
  }

  let body: unknown = undefined;
  try {
    body = await req.json();
  } catch {
    body = undefined;
  }

  const result = await handleContactSubmission(body);
  return Response.json(result.payload, { status: result.status });
};
