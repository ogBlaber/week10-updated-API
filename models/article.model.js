const { optional, string, number } = require('joi');
const mongoose = require ('mongoose');

const articleSchema = new mongoose.Schema ({
    title: {
        type: String,
        required: true,
        minlength: 3,
    },

    subtitle: {
        type: String,
        required: false,
        minlength: 3,
    },

    part: {
        type: Number,
        min: 1,
        default: 1
    },

    content: {
        type: String,
        required: true,
        minlength: 20
    },

    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },

    description: {
        type: String,
        minlength: 5,
        required: false,
    }
},
{timestamps: true});

const ArticleModel = mongoose.model ("Article", articleSchema);

module.exports = ArticleModel;