import OrderService from './order-service';

class OrderController {
  static async get(req, res, next) {
    try {
      const orders = await OrderService.getOrders(req.user.id, req.body);
      res.status(200).json({ orders });
    } catch (e) {
      next(e);
    }
  }

  static async post(req, res, next) {
    try {
      const response = await OrderService.addToCart(req.params, req.body);
      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  }

  static async deleteOne(req, res, next) {
    try {
      const isDeleted = await OrderService.deleteOrder(req.params.productId, req.user.id);
      const message = isDeleted ? 'Deleted successfully' : 'Already deleted';
      res.status(200).send({ message });
    } catch (e) {
      next(e);
    }
  }

  static async deleteMore(req, res, next) {
    try {
      const isDeleted = await OrderService.deleteMoreOrder(req.user.id, req.body.products);
      const message = isDeleted ? 'Deleted successfully' : 'Already deleted';
      res.status(200).send({ message });
    } catch (e) {
      next(e);
    }
  }

  static async updateMany(req, res, next) {
    try {
      const newPurchases = await OrderService.addProductsToPurchases(req.user.id);
      res.status(200).send({ purchases: newPurchases });
    } catch (e) {
      next(e);
    }
  }
}

export default OrderController;
