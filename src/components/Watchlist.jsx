import { useState } from "react"
import './Watchlist.css'


function Watchlist({ back }) {


  const [albums, setAlbums] = useState(
    JSON.parse(localStorage.getItem("watchlist")) || []
  )


  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)

  const [selectedInfo, setSelectedInfo] = useState(null)

  const [order, setOrder] = useState("desc")

  const [filter, setFilter] = useState("")


  const [showYearFilter, setShowYearFilter] = useState(false)

  const [showSearch, setShowSearch] = useState(false)

  const [search, setSearch] = useState("")



  // DADOS

  const [showRandom, setShowRandom] = useState(false)

  const [randomAlbum, setRandomAlbum] = useState(null)

  const [rolling, setRolling] = useState(false)





  const [album, setAlbum] = useState({

    name:"",
    artist:"",
    year:"",
    country:"",
    language:""

  })








  function saveAlbums(data){

    setAlbums(data)

    localStorage.setItem(
      "watchlist",
      JSON.stringify(data)
    )

  }









  function submitAlbum(){


    if(!album.name.trim()) return



    if(editing){


      saveAlbums(

        albums.map(item =>

          item.id === editing

          ?

          {
            ...album,
            id:item.id
          }

          :

          item

        )

      )


      setEditing(null)


    }


    else{


      saveAlbums([

        ...albums,

        {
          ...album,
          id:Date.now()
        }

      ])


    }



    setAlbum({

      name:"",
      artist:"",
      year:"",
      country:"",
      language:""

    })


    setShowForm(false)


  }









  function editAlbum(item){


    setAlbum({

      name:item.name,
      artist:item.artist,
      year:item.year,
      country:item.country,
      language:item.language

    })


    setEditing(item.id)

    setShowForm(true)


  }








  function deleteAlbum(id){


    saveAlbums(

      albums.filter(
        item=>item.id!==id
      )

    )


  }









  function randomPick(){


    if(albums.length===0) return



    setShowRandom(true)

    setRolling(true)

    setRandomAlbum(null)



    let time = 0



    const interval = setInterval(()=>{


      const random = Math.floor(
        Math.random()*albums.length
      )


      setRandomAlbum(
        albums[random]
      )



      time += 100



      if(time >= 4000){


        clearInterval(interval)



        const final = Math.floor(
          Math.random()*albums.length
        )



        setRandomAlbum(
          albums[final]
        )


        setRolling(false)


      }


    },100)


  }









  const visibleAlbums = albums

  .filter(item =>

    filter === ""

    ||

    item.year === filter

  )


  .filter(item =>

    item.name
    .toLowerCase()
    .includes(search.toLowerCase())

  )


  .sort((a,b)=>{


    if(order==="desc"){

      return Number(b.year || 0) -
      Number(a.year || 0)

    }


    return Number(a.year || 0) -
    Number(b.year || 0)


  })









return (

<div className="watchlist">



<button onClick={back}>
Volver
</button>





<h1>
Watchlist
</h1>








<div className="top-bar">



<div className="right-buttons">



<button

className="order-button"

onClick={()=>setOrder(
order==="desc"
?
"asc"
:
"desc"
)}

>

<span>↑</span>

<span>↓</span>

</button>





<button

className="dice-button"

onClick={randomPick}

>

🎲

</button>





<button

className="calendar-button"

onClick={()=>setShowYearFilter(!showYearFilter)}

>

📅

</button>





<button

className="search-button"

onClick={()=>setShowSearch(!showSearch)}

>

🔍

</button>



</div>






<button

className="add-button"

onClick={()=>setShowForm(!showForm)}

>

+

</button>



</div>









{
showForm &&


<div className="album-form">



{
editing &&

<button

className="save-button"

onClick={submitAlbum}

>

💾

</button>

}





<input

placeholder="Nombre del álbum *"

value={album.name}

onChange={
e=>setAlbum({

...album,

name:e.target.value

})
}

/>



<input

placeholder="Artista"

value={album.artist}

onChange={
e=>setAlbum({

...album,

artist:e.target.value

})
}

/>



<input

placeholder="Año"

value={album.year}

onChange={
e=>setAlbum({

...album,

year:e.target.value

})
}

/>



<input

placeholder="País"

value={album.country}

onChange={
e=>setAlbum({

...album,

country:e.target.value

})
}

/>



<input

placeholder="Idioma"

value={album.language}

onChange={
e=>setAlbum({

...album,

language:e.target.value

})
}

/>





{

!editing &&

<button onClick={submitAlbum}>

Añadir álbum

</button>

}



</div>

}








{

showYearFilter &&


<input

className="filter"

placeholder="Filtrar por año"

value={filter}

onChange={
e=>setFilter(e.target.value)
}

/>

}







{

showSearch &&


<input

className="filter"

placeholder="Buscar disco"

value={search}

onChange={
e=>setSearch(e.target.value)
}

/>

}









<div className="album-list">


{

visibleAlbums.map(item=>(


<div

className="album-card"

key={item.id}

>



<div className="album-name">


<h2>

{item.name}

{item.year && ` (${item.year})`}

</h2>


</div>







<div className="album-actions">



<button

className="info-button"

onClick={()=>setSelectedInfo(

selectedInfo===item.id

?

null

:

item.id

)}

>

i

</button>






<button

className="edit-button"

onClick={()=>editAlbum(item)}

>

e

</button>






<button

className="delete-button"

onClick={()=>deleteAlbum(item.id)}

>

🗑️

</button>



</div>









{
selectedInfo===item.id &&


<div className="info">


<p>
Artista: {item.artist || "No indicado"}
</p>


<p>
Año: {item.year || "No indicado"}
</p>


<p>
País: {item.country || "No indicado"}
</p>


<p>
Idioma: {item.language || "No indicado"}
</p>


</div>


}




</div>



))

}


</div>









{
showRandom &&


<div className="random-overlay">


<div className="random-panel">



<button

className="close-random"

onClick={()=>setShowRandom(false)}

>

X

</button>





<h2>

Tu siguiente disco:

</h2>





<div

className={

rolling

?

"album-random rolling"

:

"album-random"

}

>


{

randomAlbum

?

randomAlbum.name

:

""

}



</div>







{

!rolling && randomAlbum &&


<div className="random-result">


<p>

Te ha tocado:

</p>


<h3>

{randomAlbum.name}

</h3>


</div>


}





</div>


</div>


}





</div>


)


}


export default Watchlist