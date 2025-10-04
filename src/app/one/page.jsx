"use client"

export default function OneTwo(){

    function handleClick(){
        console.log("Button clicked");
    }


    return(
        <>

        <button onClick={handleClick}>my</button>
        </>
    )
}