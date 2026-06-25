import { Provide } from '@midwayjs/core';
import { InjectEntityModel } from '@midwayjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Product } from '../entity/Product';

@Provide()
export class ProductService {
  @InjectEntityModel(Product)
  productRepo: Repository<Product>;

  async list(page = 1, pageSize = 20, keyword?: string, categoryId?: number) {
    const where: any = { is_deleted: 0 };
    if (keyword) {
      where.name = Like(`%${keyword}%`);
    }
    if (categoryId) {
      where.category_id = categoryId;
    }

    const [list, total] = await this.productRepo.findAndCount({
      where,
      relations: ['category', 'skus', 'images'],
      order: { created_at: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    // 添加售罄状态
    const enrichedList = list.map(product => {
      const totalStock = product.skus?.reduce((sum, sku) => sum + sku.stock, 0) || 0;
      return {
        ...product,
        sold_out: totalStock === 0,
        min_price: product.skus?.length ? Math.min(...product.skus.map(s => Number(s.price))) : null,
      };
    });

    return { total, page, pageSize, list: enrichedList };
  }

  async detail(id: number) {
    const product = await this.productRepo.findOne({
      where: { id, is_deleted: 0 },
      relations: ['category', 'skus', 'images'],
    });
    if (!product) return null;

    const totalStock = product.skus?.reduce((sum, sku) => sum + sku.stock, 0) || 0;
    return {
      ...product,
      sold_out: totalStock === 0,
      min_price: product.skus?.length ? Math.min(...product.skus.map(s => Number(s.price))) : null,
    };
  }

  async create(data: Partial<Product>) {
    const product = this.productRepo.create(data);
    return await this.productRepo.save(product);
  }

  async update(id: number, data: Partial<Product>) {
    await this.productRepo.update(id, data);
    return await this.productRepo.findOne({ where: { id }, relations: ['category', 'skus', 'images'] });
  }

  async delete(id: number) {
    await this.productRepo.update(id, { is_deleted: 1 });
    return { success: true };
  }

  async toggleStatus(id: number) {
    const product = await this.productRepo.findOne({ where: { id } });
    if (!product) return null;
    const newStatus = product.status === 1 ? 0 : 1;
    await this.productRepo.update(id, { status: newStatus });
    return await this.productRepo.findOne({ where: { id }, relations: ['category', 'skus', 'images'] });
  }
}
