import { useEffect, useState } from "react"

export default function Counter(){
    const [ count, setCount] = useState(0)

    useEffect(() => {
        console.log(`component renders. count ${count}`)
    }, [count]) // dependency array.



    return(
        <div style={{
            display: 'flex',
            alignItems: 'center',
            flexDirection: 'column'
        }}>
            <h2>{count}</h2>
            <div>
                <button onClick={() => setCount(prev => prev += 1)}>Increase</button>
                <button onClick={() => setCount(prev => prev -= 1)}>Decrease</button>
            </div>
        </div>
    )
}