import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import { v4 as uuidv4 } from 'uuid';

function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")

    if (todoString) {
      try {
        let todos = JSON.parse(todoString)

        if (Array.isArray(todos)) {
          setTodos(todos)
        } else {
          localStorage.removeItem("todos")
        }
      } catch (error) {
        console.log("Invalid Todo Data:", error)
        localStorage.removeItem("todos")
      }
    }
  }, [])

  const saveToLS = (todos) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const toggleFinished = (e) => {
    setshowFinished(e.target.checked)
  }

  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id;
    });
    setTodos(newTodos)
    saveToLS(newTodos)
  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id;
    });
    setTodos(newTodos)
    saveToLS(newTodos)
  }

  const handleAdd = () => {
    let newTodos = [...todos, { id: uuidv4(), todo, isCompleted: false }];
    setTodos(newTodos)
    setTodo("")
    saveToLS(newTodos)
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let newTodos = todos.map(item => {
      if (item.id === id) {
        return { ...item, isCompleted: !item.isCompleted }
      }
      return item;
    })
    setTodos(newTodos)
    saveToLS(newTodos)
  }

  return (
    <>
      <Navbar />
      <div className="md:container md:mx-auto mx-3 my-5 rounded-xl p-5 bg-rose-100 min-h-[80vh] md:w-[35%]">
        <h1 className="font-bold text-center text-3xl">DoItRight - Manage your todos at one place</h1>
        <div className="addTodo my-5 flex flex-col gap-3">
          <h2 className="text-2xl font-bold">Add a new todo</h2>
          <div className="flex">

            <input onChange={handleChange} value={todo} type="text" className="w-full px-5 py-1 border border-gray-800 rounded-lg" />
            <button onClick={handleAdd} disabled={todo.length <= 2} className="bg-rose-600 hover:bg-rose-700 p-4 py-2 mx-2 rounded-full font-bold text-white cursor-pointer disabled:bg-rose-400">Save</button>
          </div>
        </div>
        <input className="my-4" onChange={toggleFinished} type="checkbox" checked={showFinished} />
        <label className="mx-2" htmlFor="show">Show Finished</label>
        <div className="h-px bg-black opacity-15 mx-auto my-2 w-[90%]"></div>
        <h2 className="text-2xl font-bold">Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div className="text-center m-5">No todos yet</div>}
          {todos.map(item => {

            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex my-3 justify-between items-center">
              <div className="flex items-center gap-5">
                <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id="" />
                <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              </div>
              <div className="buttons flex items-center">
                <button onClick={(e) => { handleEdit(e, item.id) }} className="bg-rose-600 hover:bg-rose-700 p-2 py-1 mx-2 rounded-md font-bold text-white cursor-pointer"><FaEdit /></button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className="bg-rose-600 hover:bg-rose-700 p-2 py-1 mx-2 rounded-md font-bold text-white cursor-pointer"><MdDeleteForever /></button>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App