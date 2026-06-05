const mongoose = require('mongoose');

const interactionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    targetId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    targetType: {
        type: String,
        required: true,
        enum: ['Project', 'Blog']
    },
    type: {
        type: String,
        required: true,
        enum: ['like', 'comment']
    },
    commentText: {
        type: String
    }
}, { timestamps: true });

interactionSchema.index(
    { user: 1, targetId: 1, targetType: 1, type: 1 },
    { unique: true, partialFilterExpression: { type: 'like' } }
);

module.exports = mongoose.model('Interaction', interactionSchema); 
