import { Link } from 'react-router-dom';
import { useContext, useEffect, useState } from 'react';
import uniqid from 'uniqid';
import OrderService from '../../services/OrderService';
import { AuthContext } from '../../contexts/AuthContext';

function PurchaseHistory() {
  const { user, token } = useContext(AuthContext);
  const [purchaseItems, setPurchaseItems] = useState([]);
  useEffect(() => {
    OrderService.getPurchaseItems(token, user.id).then((data) => {
      setPurchaseItems(data);
    });
  }, []);
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div>
      <div className="card shadow m-2 p-2">
        <div className="d-flex flex-column justify-content-center overflow-auto">
          <h5 className="card-title my-2 m-sm-3 text-center" data-testid="cardTitle">Rendelési előzmények</h5>
          {purchaseItems.map((purchaseItem) => (
            <table key={uniqid()} className="table table-striped mx-auto mb-5 w-75">
              <tbody>
                <tr>
                  <td><strong>Rendelés azonosító:</strong></td>
                  <td colSpan="2" className="text-center">{purchaseItem._id}</td>
                </tr>
                <tr>
                  <td><strong>Rendelés dátuma:</strong></td>
                  <td colSpan="2" className="text-center">{formatDate(purchaseItem.paidDate)}</td>
                </tr>
                <tr>
                  <td colSpan="2"><strong>Termékek:</strong></td>
                </tr>
                {purchaseItem.products.map((product) => (
                  <tr key={uniqid()}>
                    <td className="text-center">{product.name}</td>
                    <td className="text-center">{`${product.quantity} db`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
          <Link className="text-decoration-none slide p-2 mx-auto rounded text-center" to="/home">Vissza</Link>
        </div>
      </div>
    </div>
  );
}
export default PurchaseHistory;
