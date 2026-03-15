
import "./button.scss";
export function Button({type,text,action}:{type:any,text:string,action?:(e:any)=>void}){

    return(
        <button type={type} onClick={action}>{text}</button>
    )
}