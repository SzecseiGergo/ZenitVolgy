import { Button, Toast, ToastContainer } from 'react-bootstrap';
import React, {
  useContext, useEffect, useState,
} from 'react';
import { useNavigate, Link } from 'react-router-dom';
import * as Icon from 'react-bootstrap-icons';
import CartItemList from '../CartItemList';
import Loading from '../Loading/Loading';
import { AuthContext } from '../../contexts/AuthContext';
import OrderService from '../../services/OrderService';

function Cart() {
  const { token, user } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [toastList, setToastList] = useState([]);

  const navigate = useNavigate();

  async function handleBuy(userToken, userData) {
    await OrderService.addOrdersToPurchase(userToken, userData.id);
    const purchases = await OrderService.getPurchaseItems(userToken, userData.id);
    if (purchases.length > 0) setToastList((prev) => [...prev, { id: purchases[purchases.length - 1]._id, bg: 'light' }]);
    if (purchases.length === 0) setToastList((prev) => [...prev, { id: purchases[purchases.length - 1]._id, bg: 'danger' }]);
    setTimeout(() => {
      navigate('../home');
    }, '3000');
  }

  useEffect(() => {
    if (token) {
      setIsLoading(true);
      OrderService.getCartItems(token, user.id).then((data) => {
        setItems(data);
        setIsLoading(false);
      }).catch(() => setIsLoading(false));
    }
  }, [user, token]);
  return (
    <>
      <div className="card rounded-25px shadow m-5">
        <div className="card-body p-md-5">
          <div className="justify-content-center">
            <Loading isLoading={isLoading}>
              { (items.length !== 0) ? (
                <>
                  <div className="text-center">
                    <CartItemList cartItems={items} setCartItems={setItems} />
                    <div className="d-flex flex-row justify-content-center">
                      <Button className="me-2 py-2 slide w-100px" onClick={() => handleBuy(token, user)}>Vásárlás</Button>
                      <Button className="me-2 py-2 slide w-100px" onClick={() => navigate(-1)}>Vissza</Button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center">
                  <Icon.Cart4 className="m-5 orange text-center" size={90} />
                  <p className="h2 mb-4 blue">A kosarad üres!</p>
                  <Link className="text-decoration-none slide p-2 mt-5 mx-auto rounded" to="/home">
                    Gyerünk vásárolni!
                  </Link>
                </div>
              )}
            </Loading>
          </div>
        </div>
      </div>
      <ToastContainer position="top-end" className="mt-7">
        {toastList.map(({ id, bg }) => (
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
                {bg === 'light' ? `${id} számu rendelésed megkaptuk!` : `${id} számú rendelés nincs elküldve!`}
              </div>
            </Toast.Body>
          </Toast>
        ))}
      </ToastContainer>
    </>
  );
}

export default Cart;
