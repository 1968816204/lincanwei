const { request } = require('../../utils/request');
const app = getApp();

Page({
  data: {
    product: null,
    selectedSku: null,
    loading: true,
  },

  onLoad(options) {
    if (options.id) {
      this.loadProduct(options.id);
    }
  },

  async loadProduct(id) {
    this.setData({ loading: true });
    try {
      const res = await request(`/api/product/detail/${id}`);
      const product = res.data;
      this.setData({
        product,
        selectedSku: product.skus?.length > 0 ? product.skus[0] : null,
        loading: false,
      });
    } catch {
      this.setData({ loading: false });
      wx.showToast({ title: '商品不存在', icon: 'none' });
    }
  },

  selectSku(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      selectedSku: this.data.product.skus[index],
    });
  },

  async onFavorite() {
    try {
      await request('/api/product-favorite/toggle', 'POST', {
        product_id: this.data.product.id,
        user_id: app.globalData.userId,
      });
      wx.showToast({ title: '收藏成功', icon: 'success' });
    } catch {}
  },

  onBuy() {
    const { product, selectedSku } = this.data;
    if (!selectedSku) {
      wx.showToast({ title: '请选择规格', icon: 'none' });
      return;
    }
    if (selectedSku.stock <= 0) {
      wx.showToast({ title: '该规格已售罄', icon: 'none' });
      return;
    }
    wx.navigateTo({
      url: `/pages/order/order?productId=${product.id}&skuId=${selectedSku.id}&productName=${product.name}&specName=${selectedSku.spec_name}&price=${selectedSku.price}`,
    });
  },
});
