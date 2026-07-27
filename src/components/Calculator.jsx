import { useState } from "react";
import "./Calculator.css";


const initialScores = {

  personal:5,
  songsValue:5,
  continuity:5,
  replay:5,
  proposal:5,
  objectivity:5

};



function Calculator({back}) {


const [songs,setSongs] = useState(8)

const [special,setSpecial] = useState(false)

const [scores,setScores] = useState(initialScores)

const [result,setResult] = useState(null)



function updateScore(name,value){

setScores({

...scores,

[name]:Number(value)

})

setResult(null)

}



function reset(){

setSongs(8)

setSpecial(false)

setScores(initialScores)

setResult(null)

}





function calculate(){


const base =

scores.personal * 0.40 +

scores.songsValue * 0.15 +

scores.continuity * 0.10 +

scores.replay * 0.15 +

scores.proposal * 0.10 +

scores.objectivity * 0.10



const penalty =
songs < 8
?
(8-songs)*0.3
:
0



const bonus =
special
?
0.5
:
0



const final = base - penalty + bonus



setResult({

base:base.toFixed(2),

penalty:penalty.toFixed(2),

bonus:bonus.toFixed(2),

final:Math.max(0,final).toFixed(2)

})


}





return (

<div className="calculator">


<button onClick={back}>
Volver
</button>


<button onClick={reset}>
Resetear
</button>



<h1>
Calculadora
</h1>





<div className="slider">


<label>
Número de canciones: {songs}
</label>


<input
type="range"
min="2"
max="8"
value={songs}
onChange={e=>{

setSongs(Number(e.target.value))
setResult(null)

}}
/>


</div>








{

Object.entries({

personal:"Gusto Personal (40%)",

songsValue:"Valor de las canciones (15%)",

continuity:"Continuidad (10%)",

replay:"Replay Value (15%)",

proposal:"Propuesta (10%)",

objectivity:"Objetividad (10%)"

}).map(([key,label])=>(


<div className="slider" key={key}>


<label>
{label}: {scores[key].toFixed(1)}
</label>



<input

type="range"

min="0"

max="10"

step="0.1"

value={scores[key]}

onChange={e=>updateScore(key,e.target.value)}

/>


</div>


))

}






<label className="special">


ESPECIAL


<input

type="checkbox"

checked={special}

onChange={()=>{

setSpecial(!special)

setResult(null)

}}

/>


</label>







<button onClick={calculate}>

Calcular

</button>






{

result &&


<div className="result">


<h2>
NOTA FINAL
</h2>


<h1>
{result.final}
</h1>


<p>
Nota base: {result.base}
</p>


<p>
Penalización: -{result.penalty}
</p>


<p>
Bonus especial: +{result.bonus}
</p>


</div>


}



</div>


)


}


export default Calculator