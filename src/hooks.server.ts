/**
 * Server Hooks
 * Adds security headers to all responses.
 *
 * @module hooks.server
 */

import type { Handle } from '@sveltejs/kit';

/**
 * Security headers configuration.
 * These protect against common web vulnerabilities.
 */
const securityHeaders = {
    // Prevent MIME type sniffing
    'X-Content-Type-Options': 'nosniff',

    // Prevent clickjacking attacks
    'X-Frame-Options': 'DENY',

    // Control referrer information
    'Referrer-Policy': 'strict-origin-when-cross-origin',

    // Prevent XSS attacks (modern browsers)
    'X-XSS-Protection': '1; mode=block',

    // HTTPS enforcement (enable after confirming HTTPS works)
    // 'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',

    // Permissions policy - disable unused browser features
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
};

export const handle: Handle = async ({ event, resolve }) => {
    const response = await resolve(event);

    // Add security headers to all responses
    for (const [header, value] of Object.entries(securityHeaders)) {
        response.headers.set(header, value);
    }

    return response;
};
