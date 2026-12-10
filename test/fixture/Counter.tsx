import {useState} from 'react'

import {initialCount} from './model.ts'

export const Counter = () => {
  const [count, setCount] = useState(initialCount)
  return <button type='button' onClick={() => setCount(count + 1)}>
    {count}
  </button>
}
