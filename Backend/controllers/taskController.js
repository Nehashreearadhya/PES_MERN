const Task = require("../models/Task");

exports.createTask = async (req, res) => {
    const { title, description } = req.body;

    try {
        const task = await Task.create({
            title,
            description,
            user: req.user.id
        });

        return res.status(201).json({
            msg: "Task created successfully",
            task
        });

    } catch (error) {
        return res.status(400).json({
            error: error.message
        });
    }
}
exports.getTasks = async(req,res)=>
{
    try{
        const tasks=await Task.find({user:req.user.id})
        res.json(tasks)

    }
    catch(error)
    {
        res.status(500).json({msg:error.message})
    }
}
exports.getTaskById= async(req,res)=>
{
    try{
        const task=await Task.findOne({
            _id:req.params.id,
            user:req.user.id
        })
        if(!task)
        {
            res.status(400).json({msg:"No task found"})
        }
        res.json(task)
    }
    catch(error){
        res.status(500).json({msg:error.message})
    }
}

exports.updateTask = async(req,res)=>
{
    try{
        const task = await Task.findOneAndUpdate(
            {
                _id:req.params.id,
                user:req.user.id
            },
            req.body,
            {new:true}

        )
        if(!task)
        {
            res.status(404).json({msg:"task not found"})
        }
        res.json(task)
    }
    catch(error)
    {
        res.status(500).json({msg:error.message})
    }
}
exports.deleteTask = async(req,res)=>{
    try{
        const task= await Task.findOneAndDelete(
            {_id:req.params.id,
                user:req.user.id
            }
        )
        if(!task)
        {
            res.status(404).json({msg:"task not found"})
        }
        res.json(task)

    }
    catch(error)
    {
       res.status(500).json({msg:error.message})
    }
}