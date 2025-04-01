import Box from "./Box"
interface Props{
    props?:props
}
export default function Flex(props:Props) {
  return (
    <div className="grids">
        <h2>My budget planner</h2>
      <div className="page1">
      <Box>
        
      </Box>
       <Box></Box>
       <Box></Box>
      </div>
    </div>
  )
}
