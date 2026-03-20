import type { RequestHandler } from '@sveltejs/kit';
import { processLinkGet } from '$lib/server/link/processLink';

export const GET: RequestHandler = async (event) => processLinkGet(event);
