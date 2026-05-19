'use client'
import {useState} from 'react'

export default function ClinetComponent() {
  const [count, setCount] = useState(0)
  console.log('Client')
    return (
    <div>
        <button onClick={() => setCount(count + 1)}>Count:{count}</button>
    </div>
  )
}

