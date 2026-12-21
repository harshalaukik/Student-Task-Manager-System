const Task = require("../models/Task");


const createTask = async (req, res) =>{
try{
    const {title,description}= req.body;

    const task = await Task.create({
        title,
        description,
        userId : req.user.id
    });

    res.status(201).json({
        success:true,
        message: "Task create successfully",
        data: task
    })
} catch(error){
    res.status(500).json({
        success: false,
        message: error.message
});
}

};

const getTasks= async(req,res)=>{
    try{
        const tasks = await Task.find({
            userId: req.user.id
        });
        res.status(200).json({
            success: true,
            data: tasks,
            message: "Data Fetched Successfully"
        })
    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        });
    };

};

const updateTask =  async (req,res)=>{
    
    try{
const {id} =req.params;
const updatedTask = await Task.findOneAndUpdate({
id,
userId: req.user.id
},

req.body,
{
     returnDocument: "after",
    runValidators:true
}

) ;
if(!updatedTask){
    return res.status(404).json({
        success:false,
        message: "Task Not Found"
    })
};

res.status(200).json({
    success:true,
    message:"Task update successfully",
    data: updatedTask
});
    
}catch(error){
    res.status(500).json({
        success:false,
        message: error.message
    });
}
};

const deleteTask = async (req,res)=>{
try{
     const {id} = req.params;
     const deletedTask = await Task.findOneAndDelete({
        id,
        userId: req.user.id


     } );

     if(!deletedTask){
        res.status(404).json({
            success:false,
            message: "Task Not Found"

        })
     }

     res.status(200).json({
        success:true,
        message: "Task deleted successfully",
        data: deleteTask
     })

}catch(error){
    res.status(500).json({
       success:false,
        message: error.message
    })
}
}

module.exports = {
  createTask,
  getTasks,
  updateTask,
    deleteTask
};