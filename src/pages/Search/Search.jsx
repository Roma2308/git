import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { apiClient } from '../../axios/apiClient'
import "./Search.css"

function Search() {
    const {text} = useParams()
    const [drinks, setDrinks] = useState([])

    async function getSearch() {
        try {
            const res = await apiClient.get(`search.php?s=${text}`)
            console.log(res.data.drinks)
            setDrinks(res.data.drinks)
        } catch (error) {
            
        }
    }


    useEffect(() => {
        getSearch()
    }, [text])



  return (
    <div>
        <div  className="sear-con">
        { drinks? (
        drinks.map((item) => {
            return(
                <Card key={item.idDrink} drink={item}/>
            )
        })
    ) : (
        <h1>Карточка с таким именем нету</h1>
    )
        }
        </div>
    </div>
  )
}

export default Search