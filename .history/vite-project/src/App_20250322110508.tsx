import { useBootstrapBreakpoints, useBootstrapMinBreakpoint } from "react-bootstrap/esm/ThemeProvider"
import Flex from "./component/flex"
useBootstrapBreakpoints
useBootstrapMinBreakpoint
export default function App() {
  return (
    <div className="center">
      <Flex></Flex>
    </div>

  )
}
