import { Link } from 'react-router-dom';
import React from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';

function ToastComponent({ toastList, setToastList }) {
  return (
    <ToastContainer position="top-end" className="mt-7">
      {toastList.map(({ name, id, bg }) => (
        <Toast
          autohide
          show
          onClose={() => setToastList((prev) => prev.filter(({ id: prevId }) => id !== prevId))}
          key={id}
          bg={bg}
        >
          <Toast.Header>
            <i className="bi bi-cart3 me-2" />
            <strong className="me-auto">{bg === 'light' ? 'Sikeresen' : 'Sikertelen!'}</strong>
            <small>Épp most</small>
          </Toast.Header>
          <Toast.Body>
            <div className="d-flex flex-column align-items-center">
              {bg === 'light' ? `${name} hozzáadva a kosaradhoz!` : `${name} nem sikerült kosárba helyeznünk!`}
              <Link className="text-decoration-none slide p-2 rounded my-2 w-50 text-center" to="/cart">Kosár</Link>
            </div>
          </Toast.Body>
        </Toast>
      ))}
    </ToastContainer>
  );
}
export default ToastComponent;
