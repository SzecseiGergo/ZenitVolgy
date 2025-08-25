import { ORDERS_URL, PURCHASE_URL } from '../constants/url';

export default class OrderService {
  static getPendingItems(orderData) {
    const pendingItems = orderData.filter((item) => item.status === 'pending');
    const cartItemsObject = pendingItems.reduce((acc, item) => {
      const { name, price } = item;
      if (Object.hasOwn(acc, item.name)) {
        acc[name].qty += 1;
        acc[name].products.push(item);
      } else {
        return {
          ...acc,
          [name]: {
            name, price, qty: 1, products: [{ ...item }],
          },
        };
      }
      return acc;
    }, {});
    return Object.values(cartItemsObject);
  }

  static async getCartItems(token, userId) {
    const response = await fetch(ORDERS_URL + userId, {
      headers: {
        authorization: `Bearer ${token}`,
      },
    });
    let message;
    let orders;
    let { ok } = response;
    try {
      ({ message, orders } = await response.json());
    } catch (e) {
      ({ message } = e);
      ok = false;
    }
    if (!ok) throw new Error(message || 'Server error.');
    if (orders) return this.getPendingItems(orders);
    return null;
  }

  static async addPlusItem(token, userId, productId, schema) {
    const response = await fetch(ORDERS_URL + userId, {
      headers: {
        authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      method: 'POST',
      body: JSON.stringify({ productId, schema }),
    });
    const { ok } = response;
    if (!ok) throw new Error('Server error.');
    return response;
  }

  static async removeItem(token, productId) {
    const response = await fetch(ORDERS_URL + productId, {
      headers: {
        authorization: `Bearer ${token}`,
      },
      method: 'DELETE',
    });
    const { ok } = response;
    if (!ok) throw new Error('Server error.');
  }

  static async removeMoreItem(token, products) {
    const response = await fetch(ORDERS_URL, {
      headers: {
        authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      method: 'PATCH',
      body: JSON.stringify({ products }),
    });
    const { ok } = response;
    if (!ok) throw new Error('Server error.');
  }

  static async addOrdersToPurchase(token, userId) {
    const response = await fetch(ORDERS_URL + userId, {
      headers: {
        authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      method: 'PATCH',
    });
    const { ok } = response;
    if (!ok) throw new Error('Server error.');
  }

  static async getPurchaseItems(token, userId) {
    const response = await fetch(PURCHASE_URL + userId, {
      headers: {
        authorization: `Bearer ${token}`,
      },
    });
    let message;
    let purchases;
    let { ok } = response;
    try {
      ({ message, purchases } = await response.json());
    } catch (e) {
      ({ message } = e);
      ok = false;
    }
    if (!ok) throw new Error(message || 'Server error.');
    return purchases;
  }
}
