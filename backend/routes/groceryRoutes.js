const express = require('express');
const router = express.Router();
const { getItems, createItem, updateItem, deleteItem } = require('../controllers/groceryController');
const { protect } = require('../middleware/auth');

router.route('/')
    .get(protect, getItems)
    .post(protect, createItem);

router.route('/:id')
    .put(protect, updateItem)
    .delete(protect, deleteItem);

module.exports = router;
