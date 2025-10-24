import React from "react";
import { Link } from "react-router-dom";

function Button(props) {
    return (
        <div className="flex justify-center mt-15">
            <Link to={`${props.link.links[0]}`}>
                <div className="relative group">
                    <div className="absolute -inset-0.5 rounded-lg  bg-gradient-to-r from-white to-blue-600 blur scale-100 opacity-30 group-hover:opacity-60 duration-200 group-hover:duration-200 animate-tilt"></div>
                    <button className="relative btn text-white bg-gradient-to-r from-[#6185FE] to-[#0F1D4D] w-3xs h-8 text-center rounded-sm cursor-pointer">
                        <span className="group-hover: text-white-100 transition duration-200 " >{props.link.links[1]}</span >
                    </button>
                </div>
            </Link>
        </div>
    )
}

export default Button;