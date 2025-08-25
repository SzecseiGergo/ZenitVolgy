import { Table } from 'react-bootstrap';
import Item from './Item';
import './CartItemList.scss';

function CartItemList({ cartItems, setCartItems }) {
  return (
    <div className="card-body overflow-auto">
      <Table borderless>
        <thead>
          <tr className="text-center selectDisabled">
            <th className="text-start">Megnevezés</th>
            <th>Mennyiség</th>
            <th>Ár</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {cartItems.map((item) => (
            <Item
              key={item.name}
              item={item}
              products={item.products}
              setCartItems={setCartItems}
            />
          ))}
        </tbody>
        <tfoot>
          <tr className="fw-bold selectDisabled ">
            <td className="text-start">Összesen:</td>
            <td>{cartItems.reduce((acc, { qty }) => acc + qty, 0)}</td>
            <td className="text-center">
              {cartItems.reduce((acc, { price, qty }) => acc + price * qty, 0)}
              {' '}
              ft
            </td>
          </tr>
        </tfoot>
      </Table>
    </div>
  );
}

export default CartItemList;
