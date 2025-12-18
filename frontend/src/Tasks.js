import React, { useState, useEffect } from "react"; // 1. Import useEffect

function Tasks(){
    const [tasks, settasks] = useState([]);

    // 2. Use useEffect to load data when the page opens
    useEffect(() => {
        loadtask();
    }, []);

    const loadtask = async () => {
        try{
            const response = await fetch("http://localhost:4000/task/today");
            const data = await response.json();
            
            // 3. Set the state ONCE with the whole array
            settasks(data); 
        }
        catch(err){
            console.error("Error fetching tasks:", err);
        }
    }

    const handletoggle=async (id,currentStatus,title)=>{
        try{
            const response=await fetch(`http://localhost:4000/task/${id}`,{
                method:'PUT',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify({status:!currentStatus,title:title,id:id})    
            });
            const message=await response.text();
            console.log(message);
            loadtask(); // Reload tasks after update
        }
        catch(err){
            console.error("Error updating task:", err);
        }   
    }

    const delete_task =  async (id) => {
        try{
            const response = await fetch('http://localhost:4000/delete_task',{method:'DELETE',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify({id:id})});

        }
        catch(err){
            console.error("Error deleting task:", err);
        }
        loadtask();   
    }
    return(
        <>
            <h1>Today's Tasks</h1>
            <h3> id  task status </h3>
            {/* 4. Fix the map function to return JSX and add a Key */}
            <button onClick={loadtask}>Refresh Tasks</button>
            {tasks.map((task) => (
                <div key={task.id} className="task-card" >
                    <h3> <input type="checkbox" checked={Boolean(task.status)}
                    onChange={()=>handletoggle(task.id,task.status,task.title)}
                    ></input>   {task.id} {task.title} {task.status ? "Completed" : "Pending"}</h3>
                    <button onClick={()=>delete_task(task.id)}>Delete task</button>
                </div>
            ))}
        </>
    )
}

export default Tasks;