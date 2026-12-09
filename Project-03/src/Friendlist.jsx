import React from 'react'

export default function Friendlist() {
    const friend = ["sathak","samarrth","sahil"];
    const isOnline = true; 
  return (
    <>
        <div>FriendList</div>
        <div>
            {isOnline && friend.map((name,index)=> <div key={index}>{name}</div>)}
        </div>
    </>
  )
}

