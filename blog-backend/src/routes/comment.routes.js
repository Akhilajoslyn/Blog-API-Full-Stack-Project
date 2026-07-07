const express =
require("express");

const router =
express.Router();

const protect =
require("../middleware/auth.middleware");

const validate =
require("../middleware/validate.middleware");

const {
commentSchema
} =
require("../validators/comment.validator");

const commentController =
require("../controllers/comment.controller");

// Create Comment

router.post(

"/:postId",

protect,

validate(commentSchema),

commentController.createComment

);

// Get Comments

router.get(

"/:postId",

commentController.getCommentsByPost

);

// Update Comment

router.put(

"/:commentId",

protect,

validate(commentSchema),

commentController.updateComment

);

// Delete Comment

router.delete(

"/:commentId",

protect,

commentController.deleteComment

);

module.exports = router;
