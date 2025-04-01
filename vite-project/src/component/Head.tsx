import { MdOutlineLibraryBooks } from "react-icons/md";
import { Link } from "react-router-dom";


export default function Head() {
  return (
    <div className="head">
        <MdOutlineLibraryBooks size={25} color="white" />
        <div className="flex">
        <a href="#">salom</a>
        <Link to="/app2">Book</Link>
        <a href="#">salom</a>
        </div>
    </div>
  )
}
