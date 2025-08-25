import PurchaseModel from './purchase-model';

class PurchaseService {
  static async getPurchases(userId) {
    return PurchaseModel.find({ userId, status: 'active' });
  }
}
export default PurchaseService;
