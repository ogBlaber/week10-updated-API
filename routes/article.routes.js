const express = require ('express');
const router = express.Router();

const Article = require ('../models/article.model.js');
const requireAuth = require('../middlewares/requireAuth.js');
const ArticleModel = require('../models/article.model.js');




    router.post ('/articles', requireAuth, async (req, res, next) => {
        try {
            const {title, content} = req.body;
            if (!title || !content) {
                return res.status(400).json({
                    message: "Title and content are required"
                });
            }

            const article = new Article ({title, content, author: req.user.id});
            await article.save();

            res.status(201).json({
                message: "Article created successfully",
                data: article
            })

        } catch (error) {
            next(error);
        }
    });

    router.get ('/articles', requireAuth, async (req, res, next) => {
        try {
            const articles = await ArticleModel.find();
            return res.status(200).json({
            message: "Articles retrieved successfully",
            data: articles
        });
        } catch (error) {
            next(error)
        }
        
    });

    router.get ('/articles/:id', requireAuth, async (req, res, next) => {
        try {
        const article = await ArticleModel.findOne({
            _id: req.params.id,
        })
        if (!article) {
            return res.status(404).json({
                message: "Article not found",
            })
        }
             return res.status(200).json({
            message: "Article retrieved successfully",
            data: article
        })
        } catch (error) {
            next(error)
        }
       
    });

    router.put ('/articles/:id', requireAuth, async (req, res, next) => {
        try {
            const updatedArticle = await ArticleModel.findOneAndUpdate({
                _id: req.params.id,
                author: req.user._id
            }, req.body, {
                new: true
            })
            if (!updatedArticle) {
                return res.status(404).json({
                    message: "Article not found"
                });
            }
            return res.status(200).json({
            message: "Article updated successfully",
            data: updatedArticle
        });
        } catch (error) {
            
        }
        
    });

    router.delete ('/articles/:id', requireAuth, async (req, res, next) => {
        try {
            const deletedArticle = await ArticleModel.findOneAndDelete({
                _id: req.params.id,
                author: req.user._id
            })
            if (!deletedArticle) {
                return res.status(404).json({
                    message: "Article not found"
                })
            }
             return res.status(204).json({
            message: "Article deleted successfully"
        })
        } catch (error) {
            next(error)
        }
       
    });

    module.exports = router;