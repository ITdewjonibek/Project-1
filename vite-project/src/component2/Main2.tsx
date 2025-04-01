// import { useForm } from "react-hook-form";

// interface BookForm {
//   name: string;
//   author: string;
//   description: string;
//   price: number;
//   image: string;
//   available: boolean;
// }

// export default function Main2() {
//   const { register, handleSubmit } = useForm<BookForm>();


//  export const onSubmit = (data: BookForm) => {
//     console.log("Book Data:", data);
    
//   };

//   return (
//     <form onSubmit={handleSubmit(onSubmit)}>
//       <input className="input" {...register("name", { required: true })} placeholder="Name" />
//       <input className="input" {...register("author", { required: true })} placeholder="Author" />
//       <input className="input" {...register("description")} placeholder="Description" />
//       <input className="input" type="number" {...register("price", { valueAsNumber: true })} placeholder="Price" /> <br />
//       <input className="input" {...register("image")} placeholder="Image URL" />
//       <label>
//         <input type="checkbox" {...register("available")} /> ok
//       </label>
//       <button type="submit">Add Book</button>
//     </form>
//   );
// }




import { useForm } from "react-hook-form";
import {useBooks} from "../component/Main";

interface BookForm {
  name: string;
  image: string;
  
}

export default function Main2() {
  const { register, handleSubmit, reset } = useForm<BookForm>();
  const { addBook } = useBooks();

  const onSubmit = (data: BookForm) => {
    addBook({
      title: data.name,
      img: data.image || "./Books.png",
    });
    reset(); 
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input className="input" {...register("name", { required: true })} placeholder="Name" />
      <input className="input" {...register("image")} placeholder="Image URL" />
      <button type="submit">Add Book</button>
    </form>
  );
}
