const Joi = require ('joi');
const ArticleModel = require ('../models/article.model');

const postArticle = async (req, res, next) =>{
    const articleSchema = Joi.object({
        title: Joi.string().min(5).required(),
        content: Joi.string().min(20).required(),
        author: Joi.string().required()
    });

    const {error, value} = articleSchema.validate(req.body);
    if (error) {
        return res.status(400).json({
            message: "Please provide article title and content"
        });
    }

    try {
        const {title, content, author} = value;
        const newArticle = new ArticleModel ({
            title, content, author
        });

        await newArticle.save();
        return res.status(200).json({
            message: "Article created",
            data: newArticle
        });
    } catch (error) {
        console.error(error);
        next(error)
    }
};

const getAllArticles = async (req,res,next) => {
    const {
        limit = 10, page = 1
    } = req.query;

    const skip = (page - 1) * limit;

    try {
        const articles = await ArticleModel.find({});
        return res.status(200).json({
            message: "Articles successfully fetched",
            data: articles
        });
    } catch (error) {
        next(error)
    }
};

const getArticleById = async (req, res, next) => {
    try {
        const article = await ArticleModel.findById(req.params.id)
        if (!article) {
            return res.status(404).json({
                message: `Article with ${req.params.id} not found`
            });
        }

        return res.status(200).json({
            message: "article found",
            data: article
        })
    } catch (error) {
        next(error)
    }
};

const updateArticleById = async (req, res, next) => {
    const articleSchema = Joi.object ({
        title: Joi.string().min(5).optional(),
        content: Joi.string().min(20).optional(),
        author: Joi.string()
    });

    const {error, value} = articleSchema.validate(value);
    if (error) {
        return res.status(400).json({
            message: "Please provide article title and content"
        });
    };

    try {
        const updatedArticle = await ArticleModel.findByIdAndUpdate(
            req.params.id, 
            {...req.body},
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedArticle) {
            return res.status(404).json ({
                message: "Article not found"
            });
        }
        return res.status(200).json({
            message: "Article updated successfully",
            data: updatedArticle
        });
    } catch (error) {
        next(error)
    }
};

const deleteArticleById = async (req, res, next) => {
    try {
        const article = await ArticleModel.findByIdAndDelete(req.params.id);
        if (!article) {
            return res.status(404).json({
                message: "Article not found"
            });
        }

        return res.status(204).json({
            message: "Article deleted successfully"
        });
    } catch (error) {
        next(error)
    }
};