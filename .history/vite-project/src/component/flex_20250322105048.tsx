import Box from "./Box";

export default function Flex() {
  return (
    <div className="grids">
      <h2>My budget planner</h2>
      <div className="page1">
        <Box>
          budget
          <span>3000</span>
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
