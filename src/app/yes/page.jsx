"use client"
import { useEffect, useState } from "react";

export default function YesPage() {

    const [flowers, setFlowers] = useState([]);


    useEffect(() => {

    const newFlowers = Array.from({ length: 25 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 5 + Math.random() * 5,
        size: 15 + Math.random() * 20,
    }));


    setFlowers(newFlowers);

    }, []);

  return (
    <main
      className="
mmin-h-screen 
h-screen
flex 
items-center 
justify-center
overflow-hidden
relative
bg-gradient-to-br
from-pink-500
via-purple-500
to-red-500
text-white 
font-mono
"
    >

    {flowers.map((flower) => (

  <div
    key={flower.id}

    className="
fixed
top-[-50px]
animate-fall
pointer-events-none
z-0
"
    
    style={{
      left: `${flower.left}%`,
      animationDelay: `${flower.delay}s`,
      animationDuration: `${flower.duration}s`,
      fontSize: `${flower.size}px`,
    }}

  >
    🌸
  </div>

))}

      <div
  className="
text-center
px-5
relative
z-10
"
>
        <h1
          className="
text-4xl md:text-5xl
font-bold
drop-shadow-xl
"
        >
          Yay! I Knew You'd Say YES!❤️
        </h1>

        <p
          className="mt-3 text-lg md:text-lg"
        >
          You're The Most Amazing Person That I Know. I LOVE YOU Endlessly.
        </p>

        <h2
          className="
mt-3 text-2xl font-bold
"
        >
          💕 -Moez
        </h2>

        <div
  className="
  mt-12
  w-80 h-80
  mx-auto
  bg-white/30
  rounded-xl
  flex
  items-center
  justify-center
  backdrop-blur
  overflow-hidden
  "
>
  <img
    src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExdGN4cnVheDBtYWpham5va2VxNzcyMHp0aDM5dTVib2oyaWIwNTdxOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/10GN73YGycPXQk/giphy.gif"
    alt="love gif"
    className="
    w-full
    h-full
    object-cover
    rounded-xl
    "
  />
</div>

      </div>
    </main>
  );
}
