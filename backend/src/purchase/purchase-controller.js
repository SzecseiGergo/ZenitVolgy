import PurchaseService from './purchase-service';

class PurchaseController {
  static async get(req, res, next) {
    try {
      const purchases = await PurchaseService.getPurchases(req.params.userId);
      res.status(200).json({ purchases });
    } catch (e) {
      next(e);
    }
  }
}
export default PurchaseController;
