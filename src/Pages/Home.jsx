import React from "react";
import { Link } from "react-router-dom";
import animalImage from "../assets/animal.png";
import Review from "../components/review";

export default function Home() {
    return (
        <div className="mx-auto w-full max-w-8xl">
            {/* Hero Section */}
            <section className="bg-amber-300 shadow-sm rounded-lg mx-2 md:mx-5 p-6 sm:p-12">
                <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8">
                    {/* Text Content */}
                    <div className="text-center lg:text-right w-full lg:w-1/2 space-y-6">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-snug">
                            Animal Care, Our Dream
                            <span className="block text-xl sm:text-2xl mt-2">
                                Join to be a part of success
                            </span>
                        </h2>

                        <Link
                            className="inline-flex items-center justify-center px-6 py-3 font-medium text-white bg-orange-600 rounded-lg hover:opacity-80 transition"
                            to="/"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="text-white" width="35px" viewBox="0 0 24 24" fill="currentColor"><path d="M9.3349 11.5022L11.5049 11.5027C13.9902 11.5027 16.0049 13.5174 16.0049 16.0027L9.00388 16.0018L9.00488 17.0027L17.0049 17.0019V16.0027C17.0049 14.9202 16.6867 13.8996 16.1188 13.0019L19.0049 13.0027C20.9972 13.0027 22.7173 14.1679 23.521 15.8541C21.1562 18.9747 17.3268 21.0027 13.0049 21.0027C10.2436 21.0027 7.90437 20.4121 6.00447 19.3779L6.00592 10.0737C7.25147 10.2521 8.39122 10.7583 9.3349 11.5022ZM4.00488 9.00268C4.51772 9.00268 4.94039 9.38872 4.99816 9.88606L5.00488 10.0018V19.0027C5.00488 19.555 4.55717 20.0027 4.00488 20.0027H2.00488C1.4526 20.0027 1.00488 19.555 1.00488 19.0027V10.0027C1.00488 9.45039 1.4526 9.00268 2.00488 9.00268H4.00488ZM13.6513 3.57806L14.0046 3.93183L14.3584 3.57806C15.3347 2.60175 16.9177 2.60175 17.894 3.57806C18.8703 4.55437 18.8703 6.13728 17.894 7.11359L14.0049 11.0027L10.1158 7.11359C9.13948 6.13728 9.13948 4.55437 10.1158 3.57806C11.0921 2.60175 12.675 2.60175 13.6513 3.57806Z"></path></svg>
                            &nbsp; Care now
                        </Link>
                    </div>

                    {/* Image */}
                    <div className="w-full lg:w-1/2 flex justify-center">
                        <img
                            className="w-60 sm:w-96 md:w-[400px] lg:w-[450px]"
                            src={animalImage}
                            alt="Animal"
                        />
                    </div>
                </div>
            </section>

            <section className="bg-slate-100 shadow-sm rounded-lg mt-2 mx-2 md:mx-5 p-6 sm:p-12">
                <div className="flex flex-wrap justify-center ">

                    <div className="rounded-md p-3 m-3 bg-white w-[300px] text-center hover:bg-orange-50 transform transition-transform duration-300 hover:scale-110">
                        <Link
                            to="/desease" className="flex flex-col items-center"
                        >
                        <svg xmlns="http://www.w3.org/2000/svg" className="text-orange-600" width="40px"  viewBox="0 0 24 24" fill="currentColor"><path d="M6 4V8H18V4H20.0066C20.5552 4 21 4.44495 21 4.9934V21.0066C21 21.5552 20.5551 22 20.0066 22H3.9934C3.44476 22 3 21.5551 3 21.0066V4.9934C3 4.44476 3.44495 4 3.9934 4H6ZM9 17H7V19H9V17ZM9 14H7V16H9V14ZM9 11H7V13H9V11ZM16 2V6H8V2H16Z"></path></svg>
                       
                        <h3 className="my-2 text-lg font-bold">Know about Desease</h3>
                        <p className="mb-3">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium, veniam.</p>
                        
                        </Link>
                    </div>
                    <div className="rounded-md p-3 m-3 bg-white w-[300px] text-center flex flex-col items-center hover:bg-orange-50 transform transition-transform duration-300 hover:scale-110">
                        <Link
                            to="/Medicines" className="flex flex-col items-center"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="text-orange-600" width="40px" viewBox="0 0 24 24" fill="currentColor"><path d="M17 5V7C18.6569 7 20 8.34315 20 10V21C20 21.5523 19.5523 22 19 22H5C4.44772 22 4 21.5523 4 21V10C4 8.34315 5.34315 7 7 7V5H17ZM13 11H11V13H9V15H10.999L11 17H13L12.999 15H15V13H13V11ZM19 2V4H5V2H19Z"></path></svg>
                            <h3 className="my-2 text-lg font-bold">Medicine</h3>
                            <p className="mb-3">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium, veniam.</p>
                        
                        </Link>
                    </div>
                    <div className="rounded-md p-3 m-3 bg-white w-[300px] text-center flex flex-col items-center hover:bg-orange-50 transform transition-transform duration-300 hover:scale-110">
                        <Link
                            to="/contact" className="flex flex-col items-center"
                        >
                             <svg xmlns="http://www.w3.org/2000/svg" className="text-orange-600" width="40px" viewBox="0 0 24 24" fill="currentColor"><path d="M2 22C2 17.5817 5.58172 14 10 14C14.4183 14 18 17.5817 18 22H2ZM10 13C6.685 13 4 10.315 4 7C4 3.685 6.685 1 10 1C13.315 1 16 3.685 16 7C16 10.315 13.315 13 10 13ZM20 17H24V19H20V17ZM17 12H24V14H17V12ZM19 7H24V9H19V7Z"></path></svg>
                            <h3 className="my-2 text-lg font-bold">Contuct with us</h3>
                            <p className="mb-3">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium, veniam.</p>
                       
                        </Link>
                    </div>
                </div>
            </section>

            <section className="bg-white  rounded-lg mt-2 mx-2 md:mx-5 p-6 sm:p-12">
                <div className="flex flex-wrap justify-center">

                    <div className="bg-sky-400 p-2 rounded-sm w-[300px] m-2">
                        <p className="text-4xl text-white font-bold p-2">20,000+</p>
                        <span className="text-md font-mono p-2"> Happy Customer </span>
                    </div>

                    <div className="bg-emerald-500 p-2 rounded-sm w-[300px] m-2">
                        <p className="text-4xl text-white font-bold p-2">1,000+</p>
                        <span className="text-md font-mono p-2"> Medicine stock </span>
                    </div>

                    <div className="bg-fuchsia-500 p-2 rounded-sm w-[300px] m-2">
                        <p className="text-4xl text-white font-bold p-2">5,000+</p>
                        <span className="text-md font-mono p-2"> Disease information </span>
                    </div>
                    
                </div>
            </section>

            <section className="bg-slate-100 shadow-sm rounded-lg mt-2 mx-2 md:mx-5 p-6 sm:p-12 mb-3">
                <Review />
            </section>
           

           
        </div>
    );
}
