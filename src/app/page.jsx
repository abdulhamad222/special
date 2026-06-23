"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {

  const router = useRouter();


  // MEMORY CARDS

  const memories = [

  "Every moment spent together became a beautiful memory 💖",

  "The laughs, the talks, and the little moments we shared made those days so special ✨",

  "I wish we could create many more beautiful memories together 💌"

  ];


  const [memoryIndex,setMemoryIndex] = useState(0);
  const [showMemory,setShowMemory] = useState(true);
  const [fadeMemory,setFadeMemory] = useState(false);



  const nextMemory = ()=>{


    if(memoryIndex < memories.length - 1){


      setFadeMemory(true);


      setTimeout(()=>{

        setMemoryIndex(memoryIndex + 1);
        setFadeMemory(false);

      },400);



    }else{


      setFadeMemory(true);


      setTimeout(()=>{

        setShowMemory(false);

      },700);


    }

  };




  // NO BUTTON


  const [noPosition,setNoPosition] = useState({
    x:-65,
    y:0
  });


  const [funnyText,setFunnyText] = useState("");

  const [showYesText,setShowYesText] = useState(false);

  const [noCount,setNoCount] = useState(0);

  const [hideNo,setHideNo] = useState(false);

  const [fadeNo,setFadeNo] = useState(false);



const moveNoButton = ()=>{


const messages = [

"No escape button activated 😂",

"Hehe try catching me 😜",

"Are you sure? Think again 💖",

"Nice try FAIZA 😂",

"No is not available today 😭",

];



setFunnyText(
messages[Math.floor(Math.random()*messages.length)]
);



if(noCount >=4){


setFadeNo(true);



setTimeout(()=>{


setHideNo(true);

setFunnyText("");



setTimeout(()=>{

setShowYesText(true);

},500);



},500);



return;

}




const screenWidth = window.innerWidth;

const screenHeight = window.innerHeight;



const buttonWidth = 140;

const buttonHeight = 60;



const randomX =
Math.floor(
Math.random() *
(screenWidth-buttonWidth)
)
-
screenWidth/2;



const randomY =
Math.floor(
Math.random() *
(screenHeight-buttonHeight)
)
-
screenHeight/2;




setNoPosition({

x:randomX,

y:randomY

});



setNoCount(noCount+1);



};





return (


<main

className="
min-h-screen
flex
items-center
justify-center
bg-gradient-to-br
from-green-400
via-blue-500
to-purple-600
overflow-hidden
relative
font-mono
px-4
"



>



{/* MEMORY SCREEN */}



{
showMemory && (



<div

className="
absolute
inset-0
flex
items-center
justify-center
z-50
"



>



<div

className="
absolute
inset-0
backdrop-blur-md
bg-black/20
"


></div>





<div


className={`
relative
w-[90%]
max-w-md
min-h-[320px]
rounded-3xl
bg-white/20
border
border-white/40
backdrop-blur-xl
shadow-2xl
p-8
text-center
text-white
transition-all
duration-700


${
fadeMemory
?
"opacity-0 scale-75"
:
"opacity-100 scale-100"
}


`}



>



<div className="text-5xl mb-6">

💌

</div>




<h1

className="
text-2xl
font-bold
mb-5
"

>

Some Beautiful Memories

</h1>




<p

className="
text-lg
leading-relaxed
"

>

{memories[memoryIndex]}


</p>




<button


onClick={nextMemory}


className="
mt-10
px-8
py-3
rounded-full
bg-white
text-purple-600
font-bold
shadow-xl
hover:scale-105
transition
"


>

Next 💖

</button>



</div>




</div>


)

}





{/* MAIN PAGE */}





<div


className={`

text-center
text-white
relative
w-full
transition-all
duration-700


${
showMemory
?
"opacity-0"
:
"opacity-100"
}


`}


>



<h1

className="
text-3xl
sm:text-4xl
md:text-5xl
font-bold
drop-shadow-lg
"

>

Can You Feel The Same About These Memories? 💖

</h1>




<h2

className="
mt-2
text-3xl
sm:text-xl
md:text-3xl
"

>

Everything feels different when someone becomes a special part of your life ✨<br />FAIZA

</h2>



<p className="mt-5 text-sm sm:text-base">

I just wanted to share these little memories with you, because some moments are too special to forget 💌<br /> From : Moez💌

</p>





<div

className="
mt-10
flex
justify-center
items-center
relative
"


>



<button


onClick={()=>router.push("/yes")}


className="
px-8
sm:px-10
py-3
bg-white
text-pink-600
rounded-full
font-bold
text-lg
sm:text-xl
shadow-xl
hover:scale-105
transition
"


>

Yes💖

</button>





{

!hideNo && (



<div

className="
absolute
top-16
left-1/2
"


>



<button


onClick={moveNoButton}


style={{

transform:
`translate(${noPosition.x}px,${noPosition.y}px)`

}}



className={`


absolute
left-0
top-0
px-8
sm:px-10
py-3
bg-black/30
border
text-white
rounded-full
font-bold
text-lg
sm:text-xl
shadow-xl
whitespace-nowrap
transition-all
duration-300


${
fadeNo
?
"opacity-0 scale-50"
:
"opacity-100 scale-100"
}



`}


>

No😢

</button>



</div>


)

}





</div>





<div

className="
mt-20
h-[80px]
flex
justify-center
items-center
"


>




<p


className={`

p-3
text-sm
font-bold
bg-gray-300/30
border
rounded-full
shadow-lg
transition-all
duration-500


${
funnyText
?
"opacity-100 scale-100"
:
"opacity-0 scale-50"
}


`}



>


{funnyText}


</p>





{


showYesText && (


<p

className="
absolute
p-3
text-sm
font-bold
bg-gray-300/30
border
rounded-full
shadow-lg
"


>

That's so funny haha. Now try yes😂


</p>


)



}





</div>





</div>





</main>


);

}