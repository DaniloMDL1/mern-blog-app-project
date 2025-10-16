import { Search } from "@mui/icons-material"
import { InputAdornment, TextField } from "@mui/material"
import { useLocation, useNavigate, useSearchParams } from "react-router"

const SearchPostsBar = ({ size = "small" }) => {
    const [searchParams, setSearchParams] = useSearchParams()

    const navigate = useNavigate()
    
    const { pathname } = useLocation()


    const handleSearch = (e) => {
        if(e.key === "Enter") {
            const searchTerm = e.target.value
    
            if(pathname === "/posts") {
                const newParams = { ...Object.fromEntries(searchParams.entries()), search: searchTerm }
                setSearchParams(newParams)
            } else {
                navigate(`/posts?search=${encodeURIComponent(searchTerm)}`)
            }
        }
    }

    return (
        <TextField 
            id="search-input"
            size={size}
            fullWidth
            autoComplete="off"
            variant="outlined"
            placeholder="Search posts..."
            slotProps={{
                input: {
                    startAdornment: (
                        <InputAdornment position="start">
                            <Search />
                        </InputAdornment>
                    ),
                }
            }}
            onKeyDown={handleSearch}
        />
    )
}
export default SearchPostsBar