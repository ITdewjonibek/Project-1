import { User } from "../App";
import { FormEvent, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

interface Props {
  users: User[];
  addusers: (us: User) => void;
}

export default function UserComponent(props: Props) {
  const [show, setShow] = useState(false);
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const slouser = (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim()) {
      alert("Iltimos, barcha maydonlarni to'ldiring!");
      return;
    }

    let newUser: User = {
      id: props.users.length + 1,
      name: name,
      phone: phone,
    };

    props.addusers(newUser);

    setName(""); // Inputlarni tozalash
    setPhone(""); // Inputlarni tozalash
    handleClose(); // Modalni yopish
  };

  return (
    <div className="User">
      <Button variant="primary" onClick={handleShow}>
        Add
      </Button>

      <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
        <Modal.Header closeButton>
          <Modal.Title>User add</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form onSubmit={slouser}>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              className="form-control my-3"
              placeholder="Name"
            />
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="number"
              className="form-control"
              placeholder="Phone"
            />
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={slouser}>
            Add
          </Button>
        </Modal.Footer>
      </Modal>

      {props.users.map((user) => (
        <div className="uset" key={user.id}>
          {user.name} - {user.phone}
        </div>
      ))}
    </div>
  );
}
