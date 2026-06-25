import { Controller, Get, Post, Inject, Body, Query } from '@midwayjs/core';
import { ProductFavoriteService } from '../service/ProductFavoriteService';

@Controller('/api/product-favorite')
export class ProductFavoriteController {
  @Inject()
  favoriteService: ProductFavoriteService;

  @Get('/list')
  async list(@Query('userId') userId: number) {
    if (!userId) {
      return { code: 400, message: '参数错误：缺少userId', data: null };
    }
    const list = await this.favoriteService.list(userId);
    return { code: 200, message: 'success', data: list };
  }

  @Post('/toggle')
  async toggle(@Body() body: { product_id: number; user_id: number }) {
    if (!body.product_id || !body.user_id) {
      return { code: 400, message: '参数错误', data: null };
    }
    const result = await this.favoriteService.toggle(body.product_id, body.user_id);
    return { code: 200, message: 'success', data: result };
  }
}
