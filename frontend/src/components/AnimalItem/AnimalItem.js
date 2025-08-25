import { Link, useParams } from 'react-router-dom';
import React, { useEffect, useState, useContext } from 'react';
import { Button } from 'react-bootstrap';
import { v4 as uuid } from 'uuid';
import { ORDERS_URL } from '../../constants/url';
import { AuthContext } from '../../contexts/AuthContext';
import ToastComponent from '../ToastComponent/ToastComponent';

function AnimalItem() {
  const { user, token } = useContext(AuthContext);
  const params = useParams();
  const { itemId } = params;
  const [animalItem, setAnimalItem] = useState({});
  const [toastList, setToastList] = useState([]);

  async function getAnimal() {
    const response = await fetch(`http://localhost:5000/api/animals/${itemId}`);
    return response.json();
  }
  useEffect(() => {
    getAnimal().then((data) => {
      setAnimalItem(data);
    });
  }, []);

  const addToCart = async () => {
    const addToCartHeader = new Headers();
    addToCartHeader.append('Authorization', `Bearer ${token}`);
    addToCartHeader.append('Content-Type', 'application/json');
    const response = await fetch(ORDERS_URL + user.id, {
      method: 'POST',
      headers: addToCartHeader,
      body: JSON.stringify({ productId: animalItem._id, schema: 'AnimalSchema' }),
    }).catch(() => {
      setToastList((prev) => [...prev, { name: animalItem.hungarianName, id: `_${uuid()}`, bg: 'danger' }]);
    });
    const order = await response.json();
    if (!response.ok || order.message) {
      setToastList((prev) => [...prev, { name: animalItem.hungarianName, id: `_${uuid()}`, bg: 'danger' }]);
      return;
    }
    setToastList((prev) => [...prev, { name: animalItem.hungarianName, id: `_${uuid()}`, bg: 'light' }]);
  };

  return (
    <div>
      <div className="card shadow m-2 p-2">
        <div className="d-flex flex-column flex-sm-row justify-content-center">
          <div className="text-center">
            <img className="productImg rounded-2" src={animalItem.imgUrl} alt="ProductImage" />
            <h5 className="card-title m-3" data-testid="cardTitle">{animalItem.latinName}</h5>
          </div>
          <div className="justify-content-center my-sm-auto btnHover text-center ms-sm-5">
            <h5 className="card-title my-2 m-sm-3" data-testid="cardTitle">{`${animalItem.price} Ft`}</h5>
            <div className="d-flex flex-row mb-3">
              {user ? (
                <Button className="slide p-2 me-2" onClick={addToCart}>Kosárba</Button>
              ) : ('')}
              <Link className="text-decoration-none slide p-2 mx-auto rounded w-100 text-center" to="/animals">Vissza</Link>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-8 m-sm-auto">
          <table className="table table-striped">
            <tbody>
              <tr>
                <td><strong>Magyar név:</strong></td>
                <td className="text-center">{animalItem.hungarianName}</td>
              </tr>
              <tr>
                <td><strong>Származás:</strong></td>
                <td className="text-center">{animalItem.origin}</td>
              </tr>
              <tr>
                <td><strong>Csoport:</strong></td>
                <td className="text-center">{animalItem.group}</td>
              </tr>
              <tr>
                <td><strong>Természetes élőhely:</strong></td>
                <td className="text-center">{animalItem.naturalHabitat}</td>
              </tr>
              <tr>
                <td><strong>Testhossz:</strong></td>
                <td className="text-center">{animalItem.bodyLength}</td>
              </tr>
              <tr>
                <td><strong>Viselkedés:</strong></td>
                <td className="text-center">{animalItem.behavior}</td>
              </tr>
              <tr>
                <td><strong>Táplálkozás:</strong></td>
                <td className="text-center">{animalItem.nutrition}</td>
              </tr>
              <tr>
                <td><strong>Akvárium berendezése:</strong></td>
                <td className="text-center">{animalItem.decorations}</td>
              </tr>
              <tr>
                <td><strong>Minimum akvárium méret:</strong></td>
                <td className="text-center">{`${animalItem.aquarium} l`}</td>
              </tr>
              <tr>
                <td><strong>ph:</strong></td>
                <td className="text-center">{animalItem.ph}</td>
              </tr>
              <tr>
                <td><strong>Vízhőfok:</strong></td>
                <td className="text-center">{`${animalItem.temperature} °C`}</td>
              </tr>
              <tr>
                <td><strong>Vízkeménység:</strong></td>
                <td className="text-center">{`${animalItem.waterHardness} NK`}</td>
              </tr>
              <tr>
                <td><strong>Várható élettartam:</strong></td>
                <td className="text-center">{`${animalItem.expectedAge} év`}</td>
              </tr>
              <tr>
                <td><strong>Szaporítás:</strong></td>
                <td className="text-center">{animalItem.propagation}</td>
              </tr>

              <tr>
                <td colSpan="2">{animalItem.description}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <ToastComponent toastList={toastList} setToastList={setToastList} />
    </div>
  );
}
export default AnimalItem;
