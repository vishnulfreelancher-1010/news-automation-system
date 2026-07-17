/**
 * validateResource.js
 * Minimal payload validation so bad data from n8n (or anyone else)
 * doesn't silently corrupt the in-memory store.
 */

function validateResource(body) {
  const errors = [];

  if (!body || typeof body !== 'object') {
    return { valid: false, errors: ['Request body must be a JSON object'] };
  }

  if (!body.title || typeof body.title !== 'string' || !body.title.trim()) {
    errors.push('"title" is required and must be a non-empty string');
  }

  if (!body.link || typeof body.link !== 'string' || !body.link.trim()) {
    errors.push('"link" is required and must be a non-empty string');
  }

  if (body.creator !== undefined && typeof body.creator !== 'string') {
    errors.push('"creator" must be a string if provided');
  }

  return { valid: errors.length === 0, errors };
}

module.exports = validateResource;
