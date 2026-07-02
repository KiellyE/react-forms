import { useState } from "react"

export default function MyForm(){
    const [ name, setName ] = useState("")

    // function handleUserInput(e){
    //     setName(e.target.value)
    // }

    function handleSubmit(e){
        e.preventDefault()

        console.log(name)
    }

    return(
        <form>
            <label>Enter your name: </label>
            <input type="text" value={name}  onChange={(e) => setName(e.target.value)}/>
            <p>Current Value: {name}</p>

            <button onClick={handleSubmit}>Submit</button>
        </form>
    )
}