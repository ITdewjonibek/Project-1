import Box from "./Box";
import { useBootstrapPrefix } from "react-bootstrap/esm/ThemeProvider";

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
      <th scope="row">1</th>
      <td>Mark</td>
      <td>Otto</td>
      <td>@mdo</td>
    </tr>
    <tr>
      <th scope="row">2</th>
      <td>Jacob</td>
      <td>Thornton</td>
      <td>@fat</td>
    </tr>
    <tr>
      <th scope="row">3</th>
      <td>Larry the Bird</td>
      <td>@twitter</td>
    </tr>
  </tbody>
      </div>
    </div>
  );
}
