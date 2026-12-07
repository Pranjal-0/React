import React,{useState} from "react";

function Likes(){
    const [likes,setLikes] = useState(0);
    function increase() {
        setLikes((prev) => prev + 1);
    }
    return (
        <div onClick={increase}>
            My Likes = {likes}
        </div>
    );
}

export default Likes