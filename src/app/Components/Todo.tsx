'use client'

import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/app/redux/store'
import { addTodo, deleteTodo, toggleTodo } from '@/app/redux/todo/todoSlice'

export default function Todo() {
  const [task, setTask] = useState('')
  const todos = useSelector((state: RootState) => state.todo.items)
  const dispatch = useDispatch()

  const handleAdd = () => {
    if (task.trim()) {
      dispatch(addTodo(task))
      setTask('')
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-xl bg-white p-6 shadow-md">
      <h1 className="mb-4 text-2xl font-bold">📝 Redux Persist Todo</h1>
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 rounded border p-2"
        />
        <button
          onClick={handleAdd}
          className="rounded bg-blue-600 px-4 text-white hover:bg-blue-700"
        >
          Add
        </button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className="flex items-center justify-between border-b py-2">
            <span
              onClick={() => dispatch(toggleTodo(todo.id))}
              className={`cursor-pointer ${todo.completed ? 'text-gray-500 line-through' : ''}`}
            >
              {todo.text}
            </span>
            <button
              onClick={() => dispatch(deleteTodo(todo.id))}
              className="text-red-600 hover:text-red-800"
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
