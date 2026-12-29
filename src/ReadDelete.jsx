import axios from "axios";
import {ToastContainer,toast} from "react-toastify";

function ReadDelete(props)
{

const delTask=(_id)=>
{
	if (window.confirm("Are u sure??"))
	{
		let url="https://todoapp-29dec.onrender.com/dt";
		let d={data:{_id}};
		axios.delete(url,d)
		.then(res=>{
			toast.success("Task Deleted",{autoClose:1500});
			props.onDelete();
		})
		.catch(err=>{
			toast.error("Delete Issue"+err);
		});
		
	}
}

return(
<>
	<table border={5}>
		<thead>
			<tr>
				<th> Task </th>
				<th> Delete </th>
			</tr>	
		</thead>
		<tbody>
			{
				props.info.map((e)=>(
					<tr>
						<td> {e.task} </td>
						<td> <button onClick={()=>{delTask(e._id)}}>Delete</button></td>
					</tr>
				))
			}
		</tbody>
	</table>
</>
);
}

export default ReadDelete;