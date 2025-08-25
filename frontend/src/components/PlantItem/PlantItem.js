import { Link, useParams } from 'react-router-dom';
import React, { useEffect, useState, useContext } from 'react';
import { Button } from 'react-bootstrap';
import { v4 as uuid } from 'uuid';
import { AuthContext } from '../../contexts/AuthContext';
import { ORDERS_URL } from '../../constants/url';
import ToastComponent from '../ToastComponent/ToastComponent';

function PlantItem() {
  const { user, token } = useContext(AuthContext);
  const params = useParams();
  const { itemId } = params;
  const [plantItem, setPlantItem] = useState({});
  const [toastList, setToastList] = useState([]);

  async function getPlant() {
    const response = await fetch(`http://localhost:5000/api/plants/${itemId}`);
    return response.json();
  }
  useEffect(() => {
    getPlant().then((data) => {
      setPlantItem(data);
    });
  }, []);

  const addToCart = async () => {
    const addToCartHeader = new Headers();
    addToCartHeader.append('Authorization', `Bearer ${token}`);
    addToCartHeader.append('Content-Type', 'application/json');
    const response = await fetch(ORDERS_URL + user.id, {
      method: 'POST',
      headers: addToCartHeader,
      body: JSON.stringify({ productId: plantItem._id, schema: 'PlantSchema' }),
    }).catch(() => {
      setToastList((prev) => [...prev, { name: plantItem.hungarianName, id: `_${uuid()}`, bg: 'danger' }]);
    });
    const order = await response.json();
    if (!response.ok || order.message) {
      setToastList((prev) => [...prev, { name: plantItem.hungarianName, id: `_${uuid()}`, bg: 'danger' }]);
      return;
    }
    setToastList((prev) => [...prev, { name: plantItem.hungarianName, id: `_${uuid()}`, bg: 'light' }]);
  };

  return (
    <div>
      <div className="card shadow m-2 p-2">
        <div className="d-flex flex-column flex-sm-row justify-content-center">
          <div className="text-center">
            <img className="productImg rounded-2 w-100" src={plantItem.imgUrl} alt="ProductImage" />
            <h5 className="card-title m-3" data-testid="cardTitle">{plantItem.latinName}</h5>
          </div>
          <div className="justify-content-center  my-sm-auto  btnHover text-center ms-sm-5">
            <h5 className="card-title my-2 m-sm-3" data-testid="cardTitle">{`${plantItem.price} Ft`}</h5>
            <div className="d-flex flex-row mb-3">
              {user ? (
                <Button className="slide p-2 me-2" onClick={addToCart}>Kosárba</Button>
              ) : ('')}
              <Link className="text-decoration-none slide p-2 mx-auto rounded w-100 text-center" to="/plants">Vissza</Link>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-8 m-sm-auto">
          <table className="table table-striped">
            <tbody>
              <tr>
                <td><strong>Magyar név:</strong></td>
                <td className="text-center">{plantItem.hungarianName}</td>
              </tr>
              <tr>
                <td><strong>Származás:</strong></td>
                <td className="text-center">{plantItem.origin}</td>
              </tr>
              <tr>
                <td><strong>Elhelyezés:</strong></td>
                <td className="text-center">{plantItem.placement}</td>
              </tr>
              <tr>
                <td><strong>Fényigénye:</strong></td>
                <td className="text-center">{plantItem.lighting}</td>
              </tr>
              <tr>
                <td><strong>Magasság:</strong></td>
                <td className="text-center">{`${plantItem.maxHeight}cm`}</td>
              </tr>
              <tr>
                <td><strong>ph:</strong></td>
                <td className="text-center">{plantItem.ph}</td>
              </tr>
              <tr>
                <td><strong>Vízhőfok:</strong></td>
                <td className="text-center">{`${plantItem.temperature} °C`}</td>
              </tr>
              <tr>
                <td><strong>Vízkeménység:</strong></td>
                <td className="text-center">{`${plantItem.waterHardness} NK`}</td>
              </tr>
              <tr>
                <td><strong>Természetes élőhely:</strong></td>
                <td className="text-center">{plantItem.naturalHabitat}</td>
              </tr>

              <tr>
                <td colSpan="2">{plantItem.description}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <ToastComponent toastList={toastList} setToastList={setToastList} />
    </div>
  );
}
export default PlantItem;
