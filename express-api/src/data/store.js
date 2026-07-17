/**
 * store.js
 * Extremely small in-memory "database" for received resources.
 *
 * NOTE: Data is lost on server restart. This is intentional for the
 * scope of this project. See README.md → "Future Improvements" for
 * notes on swapping this for a real database (SQLite/Postgres/Mongo).
 */

let resources = [];
let nextId = 1;

function addResource({ title, creator, link }) {
  const resource = {
    id: nextId++,
    title,
    creator: creator || 'Unknown',
    link,
    receivedAt: new Date().toISOString(),
  };
  resources.push(resource);
  return resource;
}

function getAllResources() {
  return resources;
}

function clearResources() {
  resources = [];
  nextId = 1;
}

module.exports = {
  addResource,
  getAllResources,
  clearResources,
};
