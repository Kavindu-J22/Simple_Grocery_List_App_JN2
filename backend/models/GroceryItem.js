const mongoose = require('mongoose');

const groceryItemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a grocery item name'],
        trim: true
    },
    quantity: {
        type: String,
        required: [true, 'Please add a quantity (e.g., 1kg, 2 bottles)']
    },
    category: {
        type: String,
        required: [true, 'Please add a category'],
        enum: ['Fruit', 'Vegetable', 'Meat', 'Dairy', 'Bakery', 'Household', 'Snacks', 'Other']
    },
    isPurchased: {
        type: Boolean,
        default: false
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('GroceryItem', groceryItemSchema);
