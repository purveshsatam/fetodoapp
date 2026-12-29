import {useState,useRef} from "react";
import {ToastContainer,toast} from "react-toastify";
import axios from "axios";
function Create(props)
{

const rTask=useRef();

const [task,setTask]=useState("");

const hTask=(event)=>{setTask(event.target.value);}

const save=(event)=>{
	event.preventDefault();

	if (task==="")
	{
		toast.error("Please Enter Task",{autoClose:1500});
		rTask.current.focus();
		return;
	}

	let url="https://todoapp-29dec.onrender.com/st";
	let data={task};
	axios.post(url,data)
	.then(res=>{
		toast.success("Task Created",{autoClose:1500});
		setTask("");
		rTask.current.focus();
		props.onAdd();
	})
	.catch(err=>{
		toast.error("Issue"+err);
	});
}

return(
<>
	<h1> Create Page </h1>
	<ToastContainer/>
	<form onSubmit={save}>
	<div className="fc">
		<label> Task </label>
		<br/>
		<textarea
			placeholder="Enter Task"
			rows={2}
			cols={30}
			ref={rTask}
			onChange={hTask}
			value={task}
		></textarea>
		<br/><br/>
		<input type="submit"
			value="save"
		/>
		
	</div>
		<br/><br/>
	</form>
</>
);
}

export default Create;