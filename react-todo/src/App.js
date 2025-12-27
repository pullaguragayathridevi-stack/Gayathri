// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
 import './App.css';
 import { useState } from 'react';
 import { useTodo } from './todoProvider';

 function Home() {
  const [text,SetText]=useState("");
   const { todos, addTodo, toggleTodo, deleteTodo } = useTodo();
  
  const submitHandler=(e)=>{
     e.preventDefault();
     if(!text.trim()) return;
     addTodo(text);
     SetText("");
  };

   return (
    <div style={{padding:"20px"}}>
       <h3>ToDo List</h3>
              <form onSubmit={submitHandler}>
         <label>Enter task</label>
         <br/>
         <input 
         type="text"
         value={text}
         onChange={(e)=>SetText(e.target.value)}
         />
         <br/>
         <button >Add</button>
         </form>
                  <ul>
         {todos.map((todo) => (
           <li key={todo.id} >
             <input
               type="checkbox"
               checked={todo.completed}
               onChange={() => toggleTodo(todo.id)}
             />
             <span>
               {todo.text}
             </span>
                 <button  onClick={()=>deleteTodo(todo.id)}>X</button>
            </li>
        ))
          }
         </ul>
    </div>
   );
 }

 export default Home;
