const express = require('express');
const app = express();
app.use(express.json());
const cors = require('cors');
app.use(cors());   
const port = 4000;

const mysql = require('mysql');

const db = mysql.createConnection({host:'localhost',user:'root',password:'',database:'taskmanager'});



app.post('/insert_task',(req,res)=>{
    const {title,status} = req.body;
    const sql = 'INSERT INTO task (title,status) values (?,?)';
    db.query(sql,[title,status],(err,result)=>{
        if(err) {
            console.log("----------------ERROR----------------");
            console.log(err);  // <--- This prints the specific error to your terminal
            console.log("-------------------------------------");
            return res.status(500).send(err);
        }
        res.send("Task Added");
    })
});

app.put('/task/:id',(req,res)=>{
    const {id,title,status}=req.body;
    const sql='update task SET status=?,title= ? where id=?'
    db.query(sql,[status,title,req.params.id],(err,result)=>{
        if(err) return res.status(500).send(err);
        res.send("Updated");
    })
});

app.get('/task/today',(req,res)=>{
    const sql='select * from task where created_at=curdate()';
    db.query(sql,(err,results)=>{
        if(err) return res.status(500).send(err)
        res.json(results);
    })
});

app.delete('/delete_task',(req,res)=>{
    const {id}=req.body;
    const sql='delete from task where id=?';
    db.query(sql,[id],(err,result)=>{
        if(err) return res.status(500).send(err);
        res.send("Deleted");
    }   );
});
app.get("/",(req,res,next)=>{
    res.send("This is the hello response");
});

app.listen(4000,()=>{
    console.log("server is running");
});

