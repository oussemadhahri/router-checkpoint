import React, { useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";

function AddMovie({movieAdd}) {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterUrl, setPosterUrl] = useState("");
const [rate, setRate] = useState(1); 
console.log({id: Date.now(), title, description, posterUrl, rate})  
const  hundlsubmit =(e)=>{
  e.preventDefault();
  movieAdd({id: Date.now(), title, description, posterUrl, rate});
  setTitle("");
  setDescription("");
  setPosterUrl(""); 
    setRate(1);
    handleClose();}
  return (
    <div>
      <div className="d-flex justify-content-center mt-4">
  <Button variant="primary" onClick={handleShow}>
    Add Movie
  </Button>
</div>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>ajouter un movie</Modal.Title>
        </Modal.Header>
        <Form onSubmit={hundlsubmit} className="m-4">
          <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
            <Form.Label>title</Form.Label>
            <Form.Control
              type="texte"
              placeholder="example"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
            <Form.Label> description</Form.Label>
            <Form.Control as="textarea" rows={3} placeholder="example" 
            value={description}
            onChange={(e) => setDescription(e.target.value)}/>
          </Form.Group>
          <Form.Group className="mb-2" controlId="exampleForm.ControlInput1">
            <Form.Label>rate</Form.Label>
            <Form.Control type="number" placeholder="1-5" 
            value={rate}
                onChange={(e) => setRate(e.target.value)}
                />
          </Form.Group>
          <Form.Group className="mb-1" controlId="exampleForm.ControlInput1">
            <Form.Label>posterUrl</Form.Label>
            <Form.Control type="texte" placeholder="https//.." 
            value={posterUrl}
            onChange={(e) => setPosterUrl(e.target.value)}/>
          </Form.Group>
        <Modal.Body>Woohoo, you are reading this text in a modal!</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" type="submit">
            Save Changes
          </Button>
        </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
}

export default AddMovie;