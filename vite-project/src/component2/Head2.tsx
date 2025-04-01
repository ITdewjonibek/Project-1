import { MdOutlineLibraryBooks } from "react-icons/md";
import { Link } from "react-router-dom";

export default function Head2() {
  return (
    <div className="head2">
        <MdOutlineLibraryBooks size={25} color="white" />
        <div className="grid">
        <Link to="/">Add Product</Link>
        <a href="#">salom</a>
        <a href="#">salom</a>
        </div>
    </div>
  )
}
