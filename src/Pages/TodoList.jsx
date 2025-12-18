import React, { useState, useEffect } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios';
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import '../css/TodoList.css';


const Todolist = () => {
    const [todo, setTodo] = useState('');
    const [status, setStatus] = useState(false);
    const [todoArray, setTodoArray] = useState([]);

    useEffect(()=>{
        getTodo()
    },[])

    console.log(todoArray);

    const postTodo = async () => {
        try {
            await axios.post("https://todo-server-ec2-kvac.onrender.com/csbs/addtodo", { todo }).then((response) => { console.log(response.data) })
            setTodo('');
            setStatus(true);
            getTodo();
            setTimeout(() => setStatus(false), 3000);// 3000 means 3000 milli seconds
        } catch (err) {
            console.error(err);
        }
    }

    const getTodo = async () => {
        await axios.get("https://todo-server-ec2-kvac.onrender.com/csbs/gettodo")
            .then((response) => {
                setTodoArray(response.data)
            })

    }

    const deleteTodo= async(id) => {
        try{
            await axios.delete(`https://todo-server-ec2-kvac.onrender.com/csbs/deletetodo/${id}`).
            then( (response) => { 
                console.log(response.data) 
            });
            getTodo();
        } catch(err){
            console.error(err);
        }
    }

    const updateTodo = async(id, data) => {
        try{
            await axios.put(`https://todo-server-ec2-kvac.onrender.com/csbs/updatetodo/${id}`, {todo: data});
            getTodo();
        } catch(err){
            console.error(err);
        }
    }
    const newTodo = async(id, data) => {
        const newData = prompt("Enter your new todo");
        if(newData.trim() == ""){
            newTodo(id)
        }
        updateTodo(id, newData);
    }

    return (
        <div className="todolist">
            <Typography variant="h2" gutterBottom>
                Todo List
            </Typography>
            <div className="box">
                <Box sx={{ width: 500, maxWidth: '100%' }}>
                    <TextField
                        fullWidth
                        label="Enter your task"
                        id="fullWidth"
                        value={todo}
                        onChange={(e) => setTodo(e.target.value)} />
                </Box>
                <Stack spacing={2} direction="row">
                    <Button
                        variant="contained"
                        className="button"
                        onClick={postTodo} >
                        ADD TODO LIST
                    </Button>
                </Stack>
            </div>
            {
                status && (
                    <div style={{
                        position: "fixed",
                        top: "20px",
                        right: "20px",
                        zIndex: "9999",
                    }}>
                        <Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
                            Todo has been Posted.
                        </Alert>
                    </div>
                )
            }
            <div>   
                <ul>
                    {
                        todoArray.map((res) => (
                        <li key={res._id} className='list   '>
                            <h3>{res.todo}</h3>
                            <div className="icons">
                                <IconButton aria-label="delete" size="small">
                                    <DeleteIcon fontSize="small" onClick={() => deleteTodo(res._id)} />
                                </IconButton>
                                <IconButton aria-label="update" size="small">
                                    <EditIcon onClick={() => newTodo(res._id, res.todo)} />
                                </IconButton>
                            </div>
                        </li>
                        ))
                    }
                </ul>
            </div>


        </div>
    )
}
export default Todolist