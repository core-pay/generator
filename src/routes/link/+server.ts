import type { RequestHandler } from '@sveltejs/kit';
import { processLinkGet } from '#lib/server/link/processLink.js';

export const GET: RequestHandler = async (event) => processLinkGet(event);
