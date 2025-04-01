import Box from "./Box"
interface Props{
    props:Props
}
export default function Flex(props:Props) {
  return (
    <div className="grids">
        <h2>My budget planner</h2>
      <div className="page1">
      <Box Props={props.children}>
        <button>ddd</button>
      </Box>
       <Box></Box>
       <Box></Box>
      </div>
    </div>
  )
}
