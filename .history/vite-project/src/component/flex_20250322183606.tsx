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
        <tbody>
        <tr>
          <td>1</td>
          <td>Mark</td>
          <td>Otto</td>
          <td>@mdo</td>
        </tr>
        <tr>
          <td>2</td>
          <td>Jacob</td>
          <td>Thornton</td>
          <td>@fat</td>
        </tr>
        <tr>
          <td>3</td>
          <td colSpan={2}>Larry the Bird</td>
          <td>@twitter</td>
        </tr>
      </tbody>
      </div>
    </div>
  );
}
