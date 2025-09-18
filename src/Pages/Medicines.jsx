import React from "react";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";
export default function Medicines() {
    return(
        <div className="mx-auto w-full max-w-8xl">
             <section className="bg-white rounded-lg mt-2 mx-2  p-2  flex flex-wrap justify-center">
                <SearchBar/>
            </section>
        </div>
    )
}