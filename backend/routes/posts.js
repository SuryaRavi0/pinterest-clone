const router = require("express").Router();

const Post = require("../models/Post");

router.post("/", async (req, res) => {

  try {

    const newPost = new Post(req.body);

    const savedPost = await newPost.save();

    res.status(201).json(savedPost);

  } catch (err) {
    res.status(500).json(err);
  }

});

router.get("/", async (req, res) => {

  try {

    const posts = await Post.find();

    res.status(200).json(posts);

  } catch (err) {
    res.status(500).json(err);
  }

});

router.get("/:id", async (req, res) => {

  try {

    const post = await Post.findById(req.params.id);

    res.status(200).json(post);

  } catch (err) {

    res.status(500).json(err);

  }

});


router.put("/:id/like", async (req, res) => {

  try {

    const post = await Post.findById(req.params.id);

    if (!post.likes.includes(req.body.userId)) {

      await post.updateOne({
        $push: {
          likes: req.body.userId,
        },
      });

      res.status(200).json("Post liked");

    } else {

      await post.updateOne({
        $pull: {
          likes: req.body.userId,
        },
      });

      res.status(200).json("Post unliked");

    }

  } catch (err) {

    res.status(500).json(err);

  }

});
router.put("/:id/comment", async (req, res) => {

  try {

    const post = await Post.findById(req.params.id);

    await post.updateOne({
      $push: {
        comments: req.body.comment,
      },
    });

    res.status(200).json("Comment added");

  } catch (err) {

    res.status(500).json(err);

  }

});

module.exports = router;