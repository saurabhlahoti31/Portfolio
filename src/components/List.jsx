import React from 'react'
// let arr = ["home", "about", "contact", "services", "portfolio", "blog", "contact"];

export const List = ({ name }) => {
    return (
        <ul>
            {
                name.map((ele, index) => {
                    return <li key={index}>{ele}</li>
                })
            }
        </ul>
    )
}
