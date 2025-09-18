// CustomerReviewSlider.jsx
import React, { useState, useEffect } from 'react';


const reviews = [
  {
    name: 'Alice Smith',
    review: 'Amazing service! Highly recommended.',
    role: 'Marketing Manager',
  },
  {
    name: 'John Doe',
    review: 'Very professional and efficient.',
    role: 'Software Engineer',
  },
  {
    name: 'Emily Johnson',
    review: 'Loved the experience, will come back again!',
    role: 'Freelancer',
  },
  {
    name: 'Sk dilraj',
    review: 'Loved the experience, will come back again!',
    role: 'Freelancer',
  },
  
];

const Review = () => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 3000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <div className="max-w-full mx-auto p-6  rounded-2xl  relative">
      <div className="text-center space-y-4 bg-gray-100 rounded-sm flex flex-col items-center">
        <p className="text-lg font-medium text-gray-700 italic">
          "{reviews[current].review}"
        </p>
        <svg xmlns="http://www.w3.org/2000/svg" width="50px" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C17.52 2 22 6.48 22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2ZM6.02332 15.4163C7.49083 17.6069 9.69511 19 12.1597 19C14.6243 19 16.8286 17.6069 18.2961 15.4163C16.6885 13.9172 14.5312 13 12.1597 13C9.78821 13 7.63095 13.9172 6.02332 15.4163ZM12 11C13.6569 11 15 9.65685 15 8C15 6.34315 13.6569 5 12 5C10.3431 5 9 6.34315 9 8C9 9.65685 10.3431 11 12 11Z"></path></svg>
        <h3 className="text-xl font-semibold">{reviews[current].name}</h3>
        <p className="text-sm text-gray-500">{reviews[current].role}</p>
      </div>

      <div className="absolute top-1/2 -translate-y-1/2 left-4">
        <button onClick={prevSlide} className="p-2  rounded-full hover:bg-gray-200">
    
          <svg xmlns="http://www.w3.org/2000/svg" width="40px" viewBox="0 0 24 24" fill="currentColor"><path d="M13.9142 12L18.7071 7.20712L17.2929 5.79291L11.0858 12L17.2929 18.2071L18.7071 16.7929L13.9142 12ZM7 18V6.00001H9V18H7Z"></path></svg>
          </button>
      </div>

      <div className="absolute top-1/2 -translate-y-1/2 right-4">
        <button onClick={nextSlide} className="p-2  rounded-full hover:bg-gray-200">
          
          <svg xmlns="http://www.w3.org/2000/svg" width="40px"  viewBox="0 0 24 24" fill="currentColor"><path d="M10.0858 12L5.29289 16.7929L6.70711 18.2071L12.9142 12L6.70711 5.79291L5.29289 7.20712L10.0858 12ZM17 6.00002L17 18H15L15 6.00002L17 6.00002Z"></path></svg>
       
        </button>
      </div>

      <div className="flex justify-center mt-4 space-x-2">
        {reviews.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${
              index === current ? 'bg-blue-500' : 'bg-gray-300'
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Review;
