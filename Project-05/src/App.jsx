import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [user, setUser] = useState([]);
  async function fetcher() {
    
    try {
      const res = await fetch('https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/randomusers?page=1&limit=10')
      const data = await res.json();
      if (!res.ok) {
        throw new Error('Failed to fetch users');
      }
      setUser(data.data.data);
      console.log(data.data.data)
    } catch (error) {
        console.error(error)
    }


  }

  useEffect(()=>{
    fetcher();
  },[])
  

  return (
    <>
      <h1>Random Users</h1>
      {user.map((item)=>
        (<div key={item.key}>
          <img src={item.picture.medium} alt='User'
          />

          <p>
            Login Details:
            <br />
            UUID: {item.login.uuid}
            <br />
            Username: {item.login.username}
          </p>
          <h3>
            {item.name.first} {item.name.last}
          </h3>
          <p>
            Email:{item.email}
          </p>
          <p>
            Gender:{item.gender}
          </p>
          <p>
            Country:{item.location.country}
          </p>
        </div>)
      )}

    </>
  )
}

export default App
