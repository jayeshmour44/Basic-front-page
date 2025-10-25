import React from 'react'
import "./Card.css"
const Card = (props) => {
    return (
        <div className='card'>
            <img src="https://www.shutterstock.com/shutterstock/photos/2365806311/display_1500/stock-vector-generative-ai-artificial-intelligence-concept-illustration-2365806311.jpg" alt="" width={290} style={{border: "2px solid black"}}/>
            <h1>{props.title}</h1>
            <p>{props.description}</p>
        </div>
    )
}

export default Card
