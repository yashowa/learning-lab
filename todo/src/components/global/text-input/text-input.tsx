import { useState } from "react";
import './text-input.scss'
import { Button } from "../../button/button";

export function TextInput(){
    const [todo, setTodo] = useState('');
    const[todoList,setTodoList] = useState <string[]>([]);

    const  addTask = (e: any)=>{
        e.preventDefault();
        console.log(todo);
        if (todo!=='' && !todoList.includes(todo)){
            const newlist = [...todoList,todo ];
            setTodoList(newlist);
            setTodo('');
        }
    }

    function deletetoDo(i: number): void {
        setTodoList(prevList => prevList.filter((_, index) => index !== i));
    }
    return(
    <>
        <form onSubmit={addTask} id="todo-text-form">
            <input 
            id="todo-text-input"
            type="text" 
            value={todo} 
            onChange={(e)=>setTodo(e.target.value)}
            />
            <div>
                <Button type="submit" text='Ajouter'/>
                <Button type="submit" text='Effacer'  action={()=>setTodo('')}/>
            </div>
        </form>

        <ul>
            {
                todoList.map((task:string,i:number)=>
                <li id={'todo_'+ i}>{task} <button onClick={()=>deletetoDo(i)}> X</button></li>
            )}
        </ul>
    </>
    )
}