import { Link, useParams } from 'react-router-dom';
import React, { useEffect, useState, useContext } from 'react';
import { Button } from 'react-bootstrap';
import { v4 as uuid } from 'uuid';
import { ORDERS_URL } from '../../constants/url';
import { AuthContext } from '../../contexts/AuthContext';
import ToastComponent from '../ToastComponent/ToastComponent';

function DecorItem() {
  const { user, token } = useContext(AuthContext);
  const params = useParams();
  const { itemId } = params;
  const [decorItem, setDecorItem] = useState({});
  const [toastList, setToastList] = useState([]);

  async function getDecor() {
    const response = await fetch(`http://localhost:5000/api/decorations/${itemId}`);
    return response.json();
  }
  useEffect(() => {
    getDecor().then((data) => {
      setDecorItem(data);
    });
  }, []);

  const addToCart = async () => {
    const addToCartHeader = new Headers();
    addToCartHeader.append('Authorization', `Bearer ${token}`);
    addToCartHeader.append('Content-Type', 'application/json');
    const response = await fetch(ORDERS_URL + user.id, {
      method: 'POST',
      headers: addToCartHeader,
      body: JSON.stringify({ productId: decorItem._id, schema: 'DecorSchema' }),
    }).catch(() => {
      setToastList((prev) => [...prev, { name: decorItem.hungarianName, id: `_${uuid()}`, bg: 'danger' }]);
    });
    const order = await response.json();
    if (!response.ok || order.message) {
      setToastList((prev) => [...prev, { name: decorItem.hungarianName, id: `_${uuid()}`, bg: 'danger' }]);
      return;
    }
    setToastList((prev) => [...prev, { name: decorItem.hungarianName, id: `_${uuid()}`, bg: 'light' }]);
  };

  return (
    <div>
      <div className="card shadow m-2 p-2">
        <div className="d-flex flex-column flex-sm-row justify-content-center">
          <div className="text-center">
            <img className="productImg rounded-2 w-100" src={decorItem.imgUrl} alt="ProductImage" />
            <h5 className="card-title mb-3 fw-bold" data-testid="cardTitle">{decorItem.hungarianName}</h5>
          </div>
          <div className="justify-content-center my-sm-auto btnHover text-center ms-sm-5">
            <h5 className="card-title my-2 m-sm-3" data-testid="cardTitle">{`${decorItem.price} Ft`}</h5>
            <div className="d-flex flex-row mb-3">
              {user ? (
                <Button className="slide p-2 me-2" onClick={addToCart}>Kosárba</Button>
              ) : ('')}
              <Link className="text-decoration-none slide p-2 mx-auto rounded w-100 text-center" to="/decorations">Vissza</Link>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-8 m-sm-auto">
          <table className="table table-striped">
            <tbody>
              <tr>
                <td><strong>Magyar név:</strong></td>
                <td className="text-center">{decorItem.hungarianName}</td>
              </tr>
              <tr>
                <td><strong>Keményíti a vizet?</strong></td>
                <td className="text-center">{decorItem.hardenTheWater ? 'igen' : 'nem'}</td>
              </tr>
              <tr>
                <td colSpan="2">{decorItem.description}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <ToastComponent toastList={toastList} setToastList={setToastList} />
    </div>
  );
}
export default DecorItem;
