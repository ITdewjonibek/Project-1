import Box from "./Box";

export default function Flex() {
  return (
    <div className="grids">
      <h2>My budget planner</h2>
      <div className="page1">
        <Box>
          budget
          <h1>3000</h1>
          <button>Button 1</button>
          
        </Box>
        <Box>
           remaining
        </Box>
        <Box>
            set
        </Box>
      </div>
    </div>
  );
}
