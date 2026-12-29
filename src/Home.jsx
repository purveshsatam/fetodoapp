import Create from "./Create";
import ReadDelete from "./ReadDelete";
import {useEffect,useState} from "react";
import axios from "axios";
import {ToastContainer,toast} from "react-toastify";

function Home()
{

const [info,setInfo]=useState([]);

const get=()=>{
	let url="https://todoapp-29dec.onrender.com/gt";
	axios.get(url)
	.then(res=>{
		setInfo(res.data);	
	})
	.catch(err=>{
		toast.error("get issue"+err);	
	});
}

useEffect(()=>{
	get();
},[])

return(
<>
	<ToastContainer/>
	<h1> Home Page </h1>
	<Create onAdd={get}/>
	<ReadDelete	info={info} onDelete={get} />
</>
);
}

export default Home;