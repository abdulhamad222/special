"use client";

import { useEffect, useState } from "react";


export default function YesPage() {


const [flowers,setFlowers] = useState([]);



useEffect(()=>{


const newFlowers = Array.from({length:35}).map((_,i)=>({

id:i,

left:Math.random()*100,

delay:Math.random()*5,

duration:5+Math.random()*6,

size:15+Math.random()*25


}));


setFlowers(newFlowers);



},[]);





return (


<main


className="

min-h-screen

flex

items-center

justify-center

overflow-hidden

relative

bg-gradient-to-br

from-pink-400

via-purple-500

to-red-500

text-white

font-mono

px-4

"



>




{/* FLOWERS */}



{

flowers.map((flower)=>(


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

left:`${flower.left}%`,

animationDelay:`${flower.delay}s`,

animationDuration:`${flower.duration}s`,

fontSize:`${flower.size}px`

}}


>

🌸


</div>



))


}





{/* CONTENT */}



<div


className="

relative

z-10

text-center

w-full

max-w-xl

"


>




<div>


<div className="text-6xl mb-5">

💖

</div>




<h1


className="

text-3xl

md:text-5xl

font-bold

drop-shadow-xl

"


>


You Just Made This Moment Special ✨


</h1>





<p


className="

mt-6

text-lg

leading-relaxed

"


>


Thank you for being a part of these beautiful memories. 

Some moments in life become special because of the person we share them with.

I hope we keep creating more smiles, more laughs, and more unforgettable memories together 💌


</p>





<h2


className="

mt-6

text-2xl

font-bold

"


>

💕 - Moez


</h2>




<div


className="

mt-10

w-full

h-72

rounded-2xl

overflow-hidden

bg-white/20

"


>


<img


src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExcjlucnhpenZpa2dzZWY2aDN3ODdtemhsbGhyN3h4bzJ2ajFwM3J4eCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/jTkjPifQFu8co/giphy.gif"


alt="beautiful memory"


className="

w-full

h-full

object-cover

"


/>



</div>




<p


className="

mt-8

text-sm

opacity-90

"


>

A small page, but a big memory 💗

</p>




</div>



</div>




</main>


);

}