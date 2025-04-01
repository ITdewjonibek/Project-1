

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
    id: number; 
  };
  
  export default function Chekd(id: ChekdProps) {
    return (
      <div>
        <ul>
          <li>{id}:number</li>
          <li>hello</li>
        </ul>
      </div>
    );
  }
  