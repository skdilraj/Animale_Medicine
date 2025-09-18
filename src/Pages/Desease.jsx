import React from "react";
import { Link } from "react-router-dom";
import Blog from "../components/blog";
import SearchBar from "../components/SearchBar";
export default function Desease() {
    return (
        <div className="mx-auto w-full max-w-8xl">
            <section className="bg-white rounded-lg mt-2 mx-2  p-2  flex flex-wrap justify-center">
                <SearchBar/>
            </section>
            <section className="bg-white  rounded-lg mt-2 mx-2  p-2  md:flex md:flex-wrap justify-center hidden ">
                <div className="relative w-[180px] h-auto md:h-[75px] rounded-sm mx-2 p-2 shadow-sm transform transition-transform duration-300 hover:scale-110">
                    {/* Background layer */}
                    <div className="absolute hidden md:block inset-0 bg-[url('./assets/domestic.png')] bg-cover bg-center bg-no-repeat opacity-70 rounded-sm"></div>

                    {/* Content layer */}
                    <div className="relative z-10 flex flex-wrap justify-between">
                        <p className="mt-1 font-extrabold text-lg">Domestic Animals</p>
                    </div>
                </div>
                <div className="relative w-[180px] h-[75px] rounded-sm mx-2 p-2 shadow-sm transform transition-transform duration-300 hover:scale-110">
                    {/* Background layer */}
                    <div className="absolute hidden md:block inset-0 bg-[url('./assets/Livestock.png')] bg-cover bg-center bg-no-repeat opacity-70 rounded-sm"></div>

                    {/* Content layer */}
                    <div className="relative z-10 flex flex-wrap justify-between">
                        <p className="mt-1 font-extrabold text-lg">Livestock Animals</p>
                    </div>
                </div>
                <div className="relative w-[180px] h-[75px] rounded-sm mx-2 p-2 shadow-sm transform transition-transform duration-300 hover:scale-110">
                    {/* Background layer */}
                    <div className="absolute hidden md:block inset-0 bg-[url('./assets/wild.webp')] bg-cover bg-center bg-no-repeat opacity-70 rounded-sm"></div>

                    {/* Content layer */}
                    <div className="relative z-10 flex flex-wrap justify-between">
                        <p className="mt-1 font-extrabold text-lg">Wild Animals</p>
                    </div>
                </div>
                <div className="relative w-[180px] h-[75px] rounded-sm mx-2 p-2 shadow-sm transform transition-transform duration-300 hover:scale-110">
                    {/* Background layer */}
                    <div className="absolute hidden md:block inset-0 bg-[url('./assets/aquatic.png')] bg-cover opacity-70 rounded-sm"></div>

                    {/* Content layer */}
                    <div className="relative z-10 flex flex-wrap justify-between">
                        <p className="mt-1 font-extrabold text-lg">Aquatic Animals</p>
                    </div>
                </div>
                
            
            </section>

            <section className=" rounded-lg mt-2 mx-2  p-2  flex flex-col  bg-slate-50">
                <div className="heading text-2xl font-sans md:ml-20">
                    All desease Information
                </div>
                <div className="blog flex flex-wrap justify-center">
                <Blog/>
                <Blog/>
                <Blog/>
                </div>
                

            </section>
        </div>
    )
}