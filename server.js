require ('dotenv').config();

const connect_db = require('./database/db.js');
const TodoModel = require('./models/todoModels.js')
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
connect_db();

app.use(cors("*"));
app.use(helmet());
app.use(express.json());

const PORT = process.env.PORT || 8080 ;


// GET BY ACTIVE or query– Read
app.get("/todos", async (req, res, next) => {
    try{
        const query = req.query.completed;
        if( query != undefined){
            console.log(query)
            //_query= query === true
            const uncompleted= await TodoModel.find({completed:query});

            if(!uncompleted){
            res.status(404).json({message: "uncompleted todos not found"});
        }
            res.status(200).json(uncompleted); // Send array as JSON
        }
        const todos = await TodoModel.find({});
        res.status(200).json(todos);
        console.log(`this is the whole todos : ${todos}`);
    } catch (error){
        console.error("an error occured ", error);
        next(error);
    }
    
});

app.get('/todos/completed', async (req, res, next) => {
    try{
        const completed = await TodoModel.find({completed:true});
        res.status(200).json(completed); // Custom Read!
    }catch(err){
        console.log("an error occured:", err);
        next(err);
    }
  
});

app.get("/todos/:id", async (req, res, next) => {
    try{
        const todo = await TodoModel.findById(req.params.id);

        if(!todo){
            res.status(404).json({message: "todo not found"});
        }

        res.status(200).json(todo);
    } catch (error){
        next(error);
    }
});

app.post( '/todos', async (req, res, next) => {

    const {task, completed} = req.body;
    const newTodo = new TodoModel({
        task,
        completed
    });


    try{
        await newTodo.save();
        res.status(201).json(newTodo);
        console.log("new todo entry saved successfully on mongoDB");
    } catch(error){
        next(error);
    }

});

app.patch("/todos/:id", async (req,res,next) => {
    try{
        const update = await TodoModel.findByIdAndUpdate( req.params.id, req.body, {new: true})
        if(!update){
        res.status(404).json({message: `no update made. the todo with the id ${id} wasnt found`});
                }
    res.status(201).json(update);
    } catch(err){
        next(err);
    }
});

// DELETE Remove
app.delete('/todos/:id', async (req, res, next) => {
  try{
    todos = await TodoModel.findByIdAndDelete(req.params.id);
    if (!todos){
        res.status(404).json({message: "no todo with such id found "});
    }
    res.status(204).json({message: `todo with the id ${req.params.id} was deleted successfully`}); // Show success
  } catch(err){
    next(err);
  }
  
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message || 'Server error!' });
});

app.listen(PORT, ()=> console.log(`app is running on ${PORT}`));
