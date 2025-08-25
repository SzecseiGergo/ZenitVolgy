import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { v4 as uuid } from 'uuid';
import { Button } from 'react-bootstrap';
import { ORDERS_URL } from '../../constants/url';
import { AuthContext } from '../../contexts/AuthContext';

function CardItems({
  cardImg, cardTitle, price, borderColor, itemId, category, setToastList, product, schema,
}) {
  const { user, token } = useContext(AuthContext);

  const addToCart = async () => {
    const addToCartHeader = new Headers();
    addToCartHeader.append('Authorization', `Bearer ${token}`);
    addToCartHeader.append('Content-Type', 'application/json');
    const response = await fetch(ORDERS_URL + user.id, {
      method: 'POST',
      headers: addToCartHeader,
      body: JSON.stringify({ productId: product._id, schema }),
    }).catch(() => {
      setToastList((prev) => [...prev, { name: product.hungarianName, id: `_${uuid()}`, bg: 'danger' }]);
    });
    const order = await response.json();
    if (!response.ok || order.message) {
      setToastList((prev) => [...prev, { name: product.hungarianName, id: `_${uuid()}`, bg: 'danger' }]);
      return;
    }
    setToastList((prev) => [...prev, { name: product.hungarianName, id: `_${uuid()}`, bg: 'light' }]);
  };

  const details = `/${category}/${itemId}`;
  return (
    <div className="col-12 col-sm-6 col-lg-4  mb-2 mb-md-5">
      <div className={`card shadow card-item mx-2 p-2 ${borderColor} `}>
        <div className="card-body p-0 text-center ">
          <img className="card-img" data-testid="cardImg" src={cardImg} alt="cardImage" />
        </div>
        <h5 className="card-title mb-1 text-center" data-testid="cardTitle">{cardTitle}</h5>
        <div className="card-footer d-flex row justify-content-between">
          <small className="fs-6 fw-bold text-center orange p-2" data-testid="price">
            {`${price} Ft `}
          </small>
          <div className="d-flex justify-content-between">
            <Link className="text-decoration-none slide p-2 mx-auto rounded text-center" to={details}>Részletek</Link>
            {user ? (
              <Button className="slide p-2" onClick={addToCart}>Kosárba</Button>
            ) : ('')}
          </div>
        </div>

      </div>
    </div>
  );
}

export default CardItems;
