import React from "react"
import UserProfile from "./UserProfile"
import Location from "./Location"
import SearchBar from "./SearchBar"

function Header(){
	return(
		<>
		// logo
			<SearchBar />
			<Location />
			<UserProfile />
		</>
	)
}
export default Header