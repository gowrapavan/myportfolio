/**
 * Vercel entry for the AI Twin. The same handler runs on Netlify (netlify/functions/chat.mts) and here.
 * It is bundled into api/chat.js by scripts/build-vercel-api.mjs, so Vercel never has to resolve TypeScript imports itself.
 */
import handler from '../netlify/functions/chat.mts';

const run = (request: Request): Promise<Response> => {
  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || request.headers.get('x-real-ip') || undefined;
  return handler(request, { ip } as never);
};

export const POST = run;
export const GET = run; // answers 405 with an Allow header
