

// export default function chekd(props) {
//   return (
//     <div>
//         <ul>
//             <li>{props.id}</li>
//             <li>hello</li>
//         </ul>
//     </div>
//   )
// }
type ChekdProps = {
    id: number; // Agar id raqam bo'lsa
  };
  
  export default function Chekd({ id }: ChekdProps) {
    return (
      <div>
        <ul>
          <li>{id}</li>
          <li>hello</li>
        </ul>
      </div>
    );
  }
  