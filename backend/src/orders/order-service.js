import mongoose from 'mongoose';
import OrderModel from './order-model';
import HttpError from '../utils/HttpError';
import UserSchema from '../user/user-model';
import purchaseModel from '../purchase/purchase-model';
import PlantSchema from '../plants/plant-model';
import DecorSchema from '../decors/decor-model';
import AnimalSchema from '../animals/animal-model';

const { ObjectId } = mongoose.Types;

class OrderService {
  static async getOrders(userId) {
    return OrderModel.find({ userId, status: 'pending' });
  }

  static async addToCart({ userId }, { productId, schema }) {
    if (productId === undefined || productId === '') throw new HttpError('Product ID is required.', 400);

    if (!ObjectId.isValid(userId)) throw new HttpError('User ID is not valid.', 404);
    if (!ObjectId.isValid(productId)) throw new HttpError('Product ID is not valid.', 404);

    let user;
    try {
      user = await UserSchema.findById(userId);
    } catch (err) {
      throw new HttpError('Database error.', 400);
    }
    if (!user) throw new HttpError('User doesn\'t exist.', 400);
    let product;
    try {
      if (schema === 'PlantSchema') {
        product = await PlantSchema.findById(productId);
      }
      if (schema === 'DecorSchema') {
        product = await DecorSchema.findById(productId);
      }
      if (schema === 'AnimalSchema') {
        product = await AnimalSchema.findById(productId);
      }
    } catch (err) {
      throw new HttpError(err, 400);
    }
    if (!product) throw new HttpError('Product doesn\'t exist.', 400);

    const order = {
      status: 'pending',
      name: product.hungarianName,
      price: product.price,
      userId,
      productId,
      schema,
    };
    let dbOrder;
    try {
      dbOrder = await OrderModel.create(order);
    } catch (err) {
      throw new HttpError('Database error.', 400);
    }

    return {
      id: dbOrder._id,
      status: dbOrder.status,
      orderDate: dbOrder.orderDate,
      productId: dbOrder.productId,
    };
  }

  static async deleteOrder(productId, userId) {
    if (!ObjectId.isValid(productId)) throw new HttpError('Invalid order id!', 400);
    const order = await OrderModel.updateOne({ _id: productId, status: 'pending', userId }, { status: 'deleted' });
    return (order.matchedCount === 1);
  }

  static async deleteMoreOrder(userId, products) {
    if (!ObjectId.isValid(userId)) throw new HttpError('Invalid order id!', 400);
    const orders = await OrderModel.updateMany({ userId, productId: products[0].productId, status: 'pending' }, { status: 'deleted' });
    return orders.matchedCount;
  }

  static reduceProducts(pendingOrders) {
    const reducedPeddingObject = pendingOrders.reduce((acc, item) => {
      const { name } = item;
      if (Object.hasOwn(acc, item.name)) {
        acc[name].quantity += 1;
      } else {
        return {
          ...acc,
          [name]: {
            name, quantity: 1,
          },
        };
      }
      return acc;
    }, {});
    return Object.values(reducedPeddingObject);
  }

  static async addProductsToPurchases(userId) {
    if (!ObjectId.isValid(userId)) throw new HttpError('Invalid order id!', 400);
    const dateNow = Date.now();
    const pendingOrders = await OrderModel.find({ userId, status: 'pending' }).select('name userId productId');
    const reducedList = this.reduceProducts(pendingOrders);
    const purchase = {};
    purchase.status = 'active';
    purchase.products = reducedList;
    purchase.userId = userId;
    purchase.paidDate = dateNow;

    await purchaseModel.insertMany(purchase);
    await OrderModel.updateMany({ userId, status: 'pending' }, { status: 'paid' });
    return purchaseModel.find({ userId, paidDate: dateNow }).select('_id status productName paidDate expirationDate');
  }
}

export default OrderService;
