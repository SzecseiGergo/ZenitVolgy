import {
  DashCircle, PlusCircle, Trash,
} from 'react-bootstrap-icons';
import { useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import OrderService from '../../services/OrderService';

function Item({ item, setCartItems }) {
  const { token, user } = useContext(AuthContext);

  const handleRemove = () => {
    OrderService.removeItem(token, item.products[0]._id);
    OrderService.getCartItems(token, user.id).then((data) => {
      setCartItems(data);
    });
  };

  const handleAddPlusItem = () => {
    OrderService.addPlusItem(token, user.id, item.products[0].productId, item.products[0].schema);
    OrderService.getCartItems(token, user.id).then((data) => {
      setCartItems(data);
    });
  };

  const handleReset = () => {
    OrderService.removeMoreItem(token, item.products);
    OrderService.getCartItems(token, user.id).then((data) => {
      setCartItems(data);
    });
  };

  return (
    <tr className="item-border item-height align-middle selectDisabled">
      <td className="text-start">{item.name}</td>
      <td className="mx-auto">
        <div className="d-flex align-items-center justify-content-center blue">
          <DashCircle className="orange m-2" role="button" onClick={handleRemove} />
          <div className="selectDisabled">{item.qty}</div>
          <PlusCircle className="orange m-2" role="button" onClick={handleAddPlusItem} />
        </div>
      </td>
      <td className="text-center selectDisabled">
        {item.price}
        {' '}
        Ft
      </td>
      <td><Trash className="orange" role="button" onClick={handleReset} /></td>
    </tr>
  );
}

export default Item;
