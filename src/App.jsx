import { useEffect, useState } from 'react';
import './App.css'
import Button from 'react-bootstrap/Button';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { addTodoApi, deleteApi, editTodoApi, getTodoApi } from './service/AllApi';

function App() {

  const [input, setInput] = useState("")
  const [todoList, setTodoList] = useState([])

  // get
  const getTodoItem = async () => {
    try {
      const res = await getTodoApi();
      setTodoList(res.data)
    } catch (error) {
      console.log("Error occur", error);
    }
  }

  useEffect(() => {
    getTodoItem()
  }, [])

  // add
  const addTodoItem = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newTodo = {
      text: input,
      completed: false
    }

    try {
      const res = await addTodoApi(newTodo);
      if (res.status >= 200 && res.status < 300) {
        setTodoList([res.data, ...todoList]);
        setInput("")
      }
    } catch (error) {
      console.log("Add Error", error);
    }
  }

  // edit
  const handleEdit = async (todo) => {
    const newText = prompt("Edit your task", todo.text)
    if (!newText.trim()) return
    try {
      const res = await editTodoApi(todo.id, { text: newText });
      console.log(res);
      if (res.status >= 200 && res.status < 300) {
        setTodoList(todoList.map((t) => t.id === todo.id ? { ...t, text: newText } : t))
      }

    } catch (error) {
      console.log("Error", error);
    }
  }

  // delete
  const handleDelete = async (id) => {
    try {
      const res = await deleteApi(id);
      if (res.status >= 200 && res.status < 300) {
        setTodoList(todoList.filter((item) => item.id !== id))
      }
    } catch (error) {
      console.log("Delete error", error);
    }
  }

  // toggle
  const handleToggle = async (todo) => {
    try {
      const updatedTodo = { ...todo, completed: !todo.completed }
      const res = await editTodoApi(todo.id, updatedTodo)
      if (res.status >= 200 && res.status < 300) {
        setTodoList(todoList.map((t) => t.id === todo.id ? updatedTodo : t));
      }
    } catch (error) {
      console.log("Error occurs", error);
    }
  }

  return (
    <>
      <div className='container d-flex justify-content-center align-items-center '>
        <div className='border mt-5 p-5 shadow'>
          <h2 className='text-center mb-3'>To-do App</h2>
          <form className='d-flex gap-2 mb-3' onSubmit={addTodoItem}>
            <input value={input} onChange={(e) => setInput(e.target.value)} className='form-control' type="text" placeholder='Enter your task' />
            <Button type='submit' variant="primary">Add</Button>
          </form>

          <div>
            {
              todoList.map((todo) => (
                <div key={todo.id} className='d-flex justify-content-between align-items-center border rounded mb-2'>
                  <div className='d-flex align-items-center mb-2'>
                    <input checked={todo.completed} onChange={() => handleToggle(todo)} type="checkbox" className='me-2 ms-2 mt-2' />
                    <span style={{ textDecoration: todo.completed ? 'line-through' : "none", color: todo.completed ? '#6c757d' : 'black' }} className='mt-1'>{todo.text} </span>
                  </div>

                  <div className='d-flex gap-2'>
                    <FaEdit onClick={() => !todo.completed && handleEdit(todo)} className={`fs-5 ${todo.completed ? 'text-muted' : ''}`} />
                    <MdDelete onClick={() => handleDelete(todo.id)} className='fs-5 me-2' />
                  </div>
                </div>
              ))}

          </div>
        </div>
      </div>
    </>
  )
}

export default App
