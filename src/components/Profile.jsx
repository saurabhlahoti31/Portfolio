import React from "react";
import "./Profile.css";
import image from "../assets/3.jpg";

export const Profile = ({name}) => {
    return (
        <div className="profile">
            <table>
                <tr>
                    <td colSpan={2}>
                        <img src={image} alt="image" className="image" />
                    </td>
                </tr>
                <tr>
                    <td>Name:</td>          
                    <td>{name.name}</td>
                </tr>
                <tr>
                    <td>Age:</td>
                    <td>{name.age}</td>
                </tr>
                <tr>
                    <td>City:</td>
                    <td>{name.city}</td>
                </tr>
                <tr>
                    <td>Country:</td>
                    <td>{name.country}</td>
                </tr>
            </table>
        </div>
    )
}