import React from "react";

function Card({username , btnText="Visit me"})

{
     console.log(username);
return(

<div className="container py-10 mx-auto flex flex-col items-center justify-center rounded-md bg-white">
      
      <section className="flex flex-col text-center">
        <h1 className="max-w-xl text-6xl font-bold text-black">
          {username}
        </h1>

        <p className="mt-4 text-xl text-gray-600">
          Beautiful Doodles to Tell Your Story
        </p>
      </section>

      {/* Button Section */}
      <section className="mt-6 flex justify-around">
        <button className="mx-1 rounded-lg bg-indigo-600 px-8 py-3 text-lg text-white">
          {btnText}
        </button>

        <button className="mx-1 rounded-lg border border-black px-8 py-3 text-lg text-black">
          {btnText}
        </button>
      </section>

      <div className="mt-8">
        <img
          src="https://images.pexels.com/photos/37844278/pexels-photo-37844278.jpeg"
          alt="Workspace"
          className="w-[400px] h-[300px] object-cover rounded-lg"
       
        />
      </div>

    </div>
)
}

export default Card;