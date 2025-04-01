import Box from "./Box";

export default function Flex() {
  return (
    <div className="grids">
      <h2>My budget planner</h2>
      <div className="page1">
        <Box>
          budget
          <button>Button 1</button>
          <span>200$</span>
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
