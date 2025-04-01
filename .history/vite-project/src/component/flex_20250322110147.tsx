import Box from "./Box";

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
        <table>
            <tbody class=>
                <tr>
                    <th>jbjj</th>
                </tr>
            </tbody>
        </table>
      </div>
    </div>
  );
}
