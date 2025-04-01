import <box-icon></box-icon>
export default function Table() {
  return (
    <div className="table">
        <h1>Expenses</h1>
        <div className="card">
            <h4>shopping</h4>
            <div style={{display:'flex'}}>
            <span>20$</span>
            <i class='bx bx-message-x'></i>
            </div>
            
        </div>
        <div className="card"></div>
        <div className="card"></div>
        <div className="card"></div>
      </div>
  )
}
