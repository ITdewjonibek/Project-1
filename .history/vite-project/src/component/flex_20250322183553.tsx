import Box from "./Box";
import Table from 'react-bootstrap/Table';
export default function Flex() {
  return (
    <div className="grids">
      <h2>My budget planner</h2>
      <div className="page1">
        <Box>
          budget:
          3000$
          <button>Button 1</button>
          
        </Box>
        <Box >
           remaining:200$
        </Box>
        <Box>
            set:250$
        </Box>
      </div>
      <div className="table">
        <h1>Expenses</h1>
        import Table from 'react-bootstrap/Table';
      </div>
    </div>
  );
}
