import { Provide } from '@midwayjs/core';
import { InjectEntityModel } from '@midwayjs/typeorm';
import { Repository } from 'typeorm';
import { ProductFavorite } from '../entity/ProductFavorite';

@Provide()
export class ProductFavoriteService {
  @InjectEntityModel(ProductFavorite)
  favoriteRepo: Repository<ProductFavorite>;

  async list(userId: number) {
    return await this.favoriteRepo.find({
      where: { user_id: userId, is_deleted: 0 },
      order: { created_at: 'DESC' },
    });
  }

  async toggle(productId: number, userId: number) {
    const existing = await this.favoriteRepo.findOne({
      where: { product_id: productId, user_id: userId },
    });

    if (existing) {
      if (existing.is_deleted === 0) {
        await this.favoriteRepo.update(existing.id, { is_deleted: 1 });
        return { favorited: false };
      } else {
        await this.favoriteRepo.update(existing.id, { is_deleted: 0 });
        return { favorited: true };
      }
    }

    const favorite = this.favoriteRepo.create({ product_id: productId, user_id: userId });
    await this.favoriteRepo.save(favorite);
    return { favorited: true };
  }
}
