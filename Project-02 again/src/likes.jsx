import React,{useState} from 'react'

const Likes = () => {
    const [Likes,setLikes] = useState(0);
    function increase(){
        setLikes((prev)=>prev +1)
    }
    function decrease(){
        setLikes((prev)=>{
            if(prev>0){
                return prev-1;
            }
            return 0;
        })
    }


  return (
    <>
    <div>
        My Likes={Likes}
    </div>
    <button onClick={increase}>+</button>
    <button onClick={decrease}>-</button>
    </>
  )
}

export default Likes;