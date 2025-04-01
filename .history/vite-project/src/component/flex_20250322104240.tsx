import Box from "./Box";

export default function Flex() {
  return (
    <div className="grids">
      <h2>My budget planner</h2>
      <div className="page1">
        <Box>
          <button>Button 1</button>
        </Box>
        <Box>
          <button>Button 2</button>
        </Box>
        <Box>
          <button>Button 3</button>
        </Box>
      </div>
    </div>
  );
}
