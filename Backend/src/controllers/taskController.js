
const tasks = [
    {
        id: 1,
        title: "Learn Node.js",
        description: "Understand Node.js fundamentals",
        completed: false
    },
    {
        id: 2,
        title: "Learn Express",
        description: "Understand Express routing",
        completed: false
    },
    {
        id: 3,
        title: "Build Task Manager",
        description: "Create task management APIs",
        completed: true
    }
];

const getTasks = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Tasks fetched successfully",
        data: tasks
    });
};

module.exports ={
getTasks
};
