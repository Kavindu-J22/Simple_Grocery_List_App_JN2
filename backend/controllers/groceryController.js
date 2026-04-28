const GroceryItem = require('../models/GroceryItem');

// @desc    Get all grocery items for logged in user
// @route   GET /api/grocery
// @access  Private
const getItems = async (req, res) => {
    try {
        const items = await GroceryItem.find({ owner: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: items.length, data: items });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Create a new grocery item
// @route   POST /api/grocery
// @access  Private
const createItem = async (req, res) => {
    const { name, quantity, category } = req.body;

    if (!name || !quantity || !category) {
        return res.status(400).json({ success: false, message: 'Please provide all required fields (name, quantity, category)' });
    }

    try {
        const item = await GroceryItem.create({
            name,
            quantity,
            category,
            owner: req.user.id
        });

        res.status(201).json({ success: true, data: item });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update a grocery item
// @route   PUT /api/grocery/:id
// @access  Private
const updateItem = async (req, res) => {
    try {
        let item = await GroceryItem.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ success: false, message: 'Item not found' });
        }

        // Check ownership
        if (item.owner.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'User not authorized to update this item' });
        }

        item = await GroceryItem.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: item });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete a grocery item
// @route   DELETE /api/grocery/:id
// @access  Private
const deleteItem = async (req, res) => {
    try {
        const item = await GroceryItem.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ success: false, message: 'Item not found' });
        }

        // Check ownership
        if (item.owner.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'User not authorized to delete this item' });
        }

        await item.deleteOne();

        res.status(200).json({ success: true, message: 'Item removed' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    getItems,
    createItem,
    updateItem,
    deleteItem
};
