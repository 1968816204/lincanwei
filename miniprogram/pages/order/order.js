Page({
  data: {
    productId: '',
    skuId: '',
    productName: '',
    specName: '',
    price: '',
    name: '',
    phone: '',
    address: '',
  },

  onLoad(options) {
    this.setData({
      productId: options.productId || '',
      skuId: options.skuId || '',
      productName: decodeURIComponent(options.productName || ''),
      specName: decodeURIComponent(options.specName || ''),
      price: options.price || '',
    });
  },

  onNameInput(e) {
    this.setData({ name: e.detail.value });
  },

  onPhoneInput(e) {
    this.setData({ phone: e.detail.value });
  },

  onAddressInput(e) {
    this.setData({ address: e.detail.value });
  },

  onSubmit() {
    const { name, phone, address } = this.data;
    if (!name.trim()) {
      wx.showToast({ title: '请输入收货人', icon: 'none' });
      return;
    }
    if (!phone.trim() || phone.length !== 11) {
      wx.showToast({ title: '请输入正确手机号', icon: 'none' });
      return;
    }
    if (!address.trim()) {
      wx.showToast({ title: '请输入收货地址', icon: 'none' });
      return;
    }

    wx.showModal({
      title: '确认下单',
      content: `购买 ${this.data.productName} (${this.data.specName})，合计 ¥${this.data.price}`,
      success: (res) => {
        if (res.confirm) {
          wx.showToast({ title: '下单成功', icon: 'success' });
          setTimeout(() => {
            wx.navigateBack();
          }, 1500);
        }
      },
    });
  },
});
