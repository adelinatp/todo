import React, { useState } from 'react';
import "./style/Todo.css"

const data = [
  { id: 1, text: 'Task 1'},
  { id: 2, text: 'Task 2'}
];

const Todo = () => {
  
  const [removeTask, setRemoveTask] = useState("")

  const deleteTask = (task)=>{
    data.splice(data.indexOf(task.id), 1)
      setRemoveTask(!removeTask)
  }

  return (
    <table className="simple-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Text</th>
          <th>View</th>
          <th>Delete</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.text}</td>
            <td>
                <button onClick={()=>alert(item.text)}>view</button>
            </td>
            <td>
              <button onClick={()=>deleteTask(item.id)}>
                delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Todo;
