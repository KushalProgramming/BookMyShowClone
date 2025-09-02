import React from "react"
import {useState } from "react"

function SearchBar(){
	const [searchText,setSearchText] = useState("")
	return(
		<>
			<input type = "text"
				placeholder = "Enter movie name"
				onChange={event=> setSearchText(event.target.value)}/>
		</>
	)
}

export default SearchBar