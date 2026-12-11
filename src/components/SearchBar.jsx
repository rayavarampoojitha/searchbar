import React, { useEffect, useState } from 'react'
import "../styles/SearchBar.css"

const SearchBar = () => {
    let[search,setSearch]=useState("")
    let[results,setResults] =useState([])
    let [showResults,setShowResults] = useState(false)
   

    async function getData(){
       let res= await fetch('https://dummyjson.com/recipes/search?q=' + search)
       let data = await res.json()
       setResults(data.recipes)

    }

    useEffect(()=>{
        let timer = setTimeout(getData, 1000)
        return ()=>{
          clearTimeout(timer)
        }

    },[search])
  return (
    <div className='search-container'>
      
      <input type="text" className='search-input'
      id="" placeholder='Search for recipes'
      value={search}
      onChange={(e)=>setSearch(e.target.value)}
      onFocus={()=>setShowResults(true)}
      onBlur={()=>setShowResults(false)}
      
       />
      {
        showResults && ((<div className="results">
         {
            results.map((rec)=>(
                <div key={rec.id}>
                    {rec.name}
                </div>
            ))
         }
      </div>))
      }
    </div>
  )
}

export default SearchBar
