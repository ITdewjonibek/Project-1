
import { createContext, useState, useContext, ReactNode } from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { MdEditNote } from "react-icons/md";

interface Domen {
  id: number;
  img: string;
  title: string;
}

interface BookContextType {
  books: Domen[];
  addBook: (newBook: Omit<Domen, "id">) => void;
}

const BookContext = createContext<BookContextType | undefined>(undefined);

export function BookProvider({ children }: { children: ReactNode }) {
  const [books, setBooks] = useState<Domen[]>([
    {
      id: 1,
      img: "./Books.png",
      title: "Birinchi kitob vhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh",
    },
    {
      id: 2,
      img: "./Books.png",
      title: "2 kitob vhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh",
    },
    {
      id: 3,
      img: "./Books.png",
      title: "3 kitob vhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh",
    },
    {
      id: 4,
      img: "./Books.png",
      title: "4 kitob vhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh",
    },
  ]);

  const addBook = (newBook: Omit<Domen, "id">) => {
    setBooks((prev) => [...prev, { ...newBook, id: prev.length + 1 }]);
  };

  return (
    <BookContext.Provider value={{ books, addBook }}>
      {children}
    </BookContext.Provider>
  );
}

export function useBooks() {
  const context = useContext(BookContext);
  if (!context) throw new Error("");
  return context;
}

export default function Main() {
  const { books } = useBooks();

  return (
    <div className="Main">
      {books.map((book) => (
        <div key={book.id} className="cardbook">
          <img src={book.img} alt={book.title} />
          <p>{book.title}</p>
          <div className="ico">
            <div className="icon-container">
              <MdEditNote className="icon2" size={30} />
              <span className="tooltip">Edit</span>
            </div>
            <div className="icon-container">
              <RiDeleteBin6Line className="icon2" size={30} />
              <span className="tooltip">Delete</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

