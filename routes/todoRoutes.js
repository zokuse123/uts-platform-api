const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");

const { todos } = require("../data/db");

const router = express.Router();

router.use(authMiddleware);


router.get("/", (req, res) => {

  res.json({
    success: true,
    data: todos
  });

});


router.post("/", (req, res) => {

  const { title } = req.body;

  const todo = {
    id: Date.now(),
    title,
    completed: false
  };

  todos.push(todo);

  res.json({
    success: true,
    data: todo
  });

});


router.patch("/:id", (req, res) => {

  const todo = todos.find(t => t.id == req.params.id);

  if (!todo) {
    return res.status(404).json({
      success: false
    });
  }

  todo.title = req.body.title ?? todo.title;
  todo.completed = req.body.completed ?? todo.completed;

  res.json({
    success: true,
    data: todo
  });

});


router.delete("/:id", (req, res) => {

  const index = todos.findIndex(t => t.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({
      success: false
    });
  }

  todos.splice(index, 1);

  res.json({
    success: true
  });

});

module.exports = router;