import { useState } from 'react';
import './Form.css';

function Form(){
    const [title, setTitle] = useState('');   

    // Inside Form.js

const handlesubmit = async (e) => {
    e.preventDefault();
    console.log("1. Sending POST request..."); // You see this now

    try {
        const response = await fetch('http://localhost:4000/insert_task', {
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: title, status: false }),
        });

        console.log("2. Response Status:", response.status); // Check this number!

        const message = await response.text();
        console.log("3. Server Message:", message);


    } catch (error) {
        console.error("Connection Error:", error);
        alert("Could not connect to server. Is Node.js running?");
    }
}

    return (
        // Make sure the spelling matches exactly
        <>
        <h1 style={{textAlign:'center'}}>Tast Management System</h1>

         <form onSubmit={handlesubmit}> 
            <label>Task_Title :</label>
            <input type="text" value={title} onChange={(e)=> setTitle(e.target.value)} />
            <button type="submit">Add</button>
        </form>
        </>
       
    )
}
export default Form;