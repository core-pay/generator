import { handleOptions, withCorsHeaders } from '#lib/server/apiHandler.js';

export const OPTIONS = handleOptions;

export const GET = async () => {
	const response = Response.json({
		status: 'ok',
		message: 'pong',
		timestamp: new Date().toISOString()
	});

	return withCorsHeaders(response);
};
