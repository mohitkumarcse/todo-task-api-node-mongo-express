import express from 'express';
import TodoModel from '../models/TodoSchema.js'

const route = express.Router();



route.get('/', async (req, res) => {
  try {
    const todoList = await TodoModel.find();

    if (!todoList) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
    }

    return res.json({
      success: true,
      message: "Todo list fetch Successfully !",
      TodoList: todoList
    })

  } catch (err) {
    console.error("Create Todo error:", err);
    res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
})


route.get('/view/:id', async (req, res) => {

  const id = req.params.id;

  try {

    const todoListById = await TodoModel.find({ _id: id });
    if (!todoListById) {
      return res.status(404).json({
        success: false,
        message: "Todo Not Found"
      })
    }

    return res.status(200).json({
      success: true,
      message: "Single record fetch successfully",
      todoListById: todoListById
    })

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
});

route.post('/create', async (req, res) => {
  console.log('req.body', req.body)
  const { title, description } = req.body;

  try {
    const CreateTodo = await TodoModel({
      title,
      description
    });

    await CreateTodo.save();

    return res.json({
      success: true,
      message: "Todo Created Successfully !",
      Todo: CreateTodo
    })

  } catch (err) {
    console.error("Create Todo error:", err);
    res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
});

route.delete('/delete/:id', async (req, res) => {
  const id = req.params.id;

  try {

    const deletedTodo = await TodoModel.findByIdAndDelete({ _id: id });

    if (!deletedTodo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
    }

    return res.json({
      success: true,
      message: 'Todo deleted successfully',
      Todo: deletedTodo
    });
  } catch (err) {
    console.error("delete Todo error:", err);
    res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
});

route.put('/update/:id', async (req, res) => {
  const id = req.params.id;
  const { title, description } = req.body;
  try {

    const updateTodo = await TodoModel.findByIdAndUpdate({ _id: id }, {
      $set: {
        title,
        description
      }
    }, { new: true });

    if (!updateTodo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
    }

    return res.json({
      success: true,
      message: 'Todo Update successfully',
      Todo: updateTodo
    });

  } catch (err) {
    console.error("update Todo error:", err);
    res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }

});

export default route;