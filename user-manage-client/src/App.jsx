import { Suspense } from 'react'
import './App.css'
import AllUsers from './components/AllUsers'
function App() {

  const userPromise = fetch('http://localhost:5000/users').then(res => res.json())
  return (
    <>
      <h1 className='text-3xl text-green-500'>Welcome to user management</h1>
      {
        <Suspense fallback={<p>Loading...</p>}>
          <AllUsers userPromise={userPromise}></AllUsers>
        </Suspense>
      }
    </>
  )
}

export default App