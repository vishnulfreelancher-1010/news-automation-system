/**
 * routes/resources.js
 * Handles /api/resources
 *
 *  POST /api/resources  -> receive a filtered AI article from n8n, store it
 *  GET  /api/resources  -> return every resource stored so far
 */

const express = require('express');
const router = express.Router();
const { addResource, getAllResources } = require('../data/store');
const validateResource = require('../utils/validateResource');

// POST /api/resources
router.post('/', (req, res) => {
  const { valid, errors } = validateResource(req.body);

  if (!valid) {
    console.warn('⚠️  Rejected invalid resource payload:', errors);
    return res.status(400).json({
      success: false,
      message: 'Invalid resource payload',
      errors,
    });
  }

  const { title, creator, link } = req.body;
  const savedResource = addResource({ title, creator, link });

  // Pretty console output, as requested
  console.log('\n📥 New Resource Received');
  console.log('──────────────────────────────────────');
  console.log(`  ID       : ${savedResource.id}`);
  console.log(`  Title    : ${savedResource.title}`);
  console.log(`  Author   : ${savedResource.creator}`);
  console.log(`  Link     : ${savedResource.link}`);
  console.log(`  Received : ${savedResource.receivedAt}`);
  console.log('──────────────────────────────────────\n');

  return res.status(201).json({
    success: true,
    message: 'Resource received successfully',
    data: savedResource,
  });
});

// GET /api/resources
router.get('/', (req, res) => {
  const all = getAllResources();
  return res.status(200).json({
    success: true,
    message: `Fetched ${all.length} resource(s)`,
    data: all,
  });
});

module.exports = router;
