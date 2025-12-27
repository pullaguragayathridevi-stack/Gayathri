import {createContext,useContext,useEffect,useState} from 'react';
const TodoContext=createContext();
export const useTodo=()=>useContext(TodoContext);

export const TodoProvider=({children})=>{
    const [todos,setTodos]=useState(()=>{
        return JSON.parse(localStorage.getItem("todos"))||[];
    });


    useEffect(()=>{
        localStorage.setItem("todos",JSON.stringify(todos));
    },[todos]);

    const addTodo=(text)=>{
        setTodos([
            ...todos,
            {id:Date.now(),text,completed:false}
        ]);
    };


    const toggleTodo=(id)=>{
        setTodos(
            todos.map(t=> t.id===id? 
                {...t,completed : !t.completed}:t
        )
    );
    };

const deleteTodo=(id)=>{
    setTodos(todos.filter(t=> t.id!==id));
};
return(
    <TodoContext.Provider value={{todos,addTodo,toggleTodo,deleteTodo}}>
        {children}
    </TodoContext.Provider>
);
};
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { TodoProvider } from '../../TodoProvider';
import { BrowserRouter } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
   <TodoProvider>
    <App />
    </TodoProvider>
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();