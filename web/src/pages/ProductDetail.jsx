import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductDetail, toggleFavorite } from '../utils/api';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSku, setSelectedSku] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    setLoading(true);
    try {
      const res = await getProductDetail(id);
      setProduct(res.data);
      if (res.data?.skus?.length > 0) {
        setSelectedSku(res.data.skus[0]);
      }
    } catch {
      setProduct(null);
    } finally {
      setLoading(false);
    }
  };

  const handleFavorite = async () => {
    try {
      await toggleFavorite({ product_id: Number(id), user_id: 1 });
      alert('收藏操作成功');
    } catch {
      alert('操作失败');
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: 80, color: '#999' }}>加载中...</div>;
  }

  if (!product) {
    return (
      <div style={{ textAlign: 'center', padding: 80 }}>
        <div style={{ color: '#999', marginBottom: 16 }}>商品不存在</div>
        <button onClick={() => navigate('/list')}>返回列表</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: 20 }}>
      <button onClick={() => navigate('/list')} style={{ marginBottom: 16, cursor: 'pointer' }}>← 返回列表</button>

      <div style={{ display: 'flex', gap: 40 }}>
        {/* 图片区域 */}
        <div style={{ width: 500 }}>
          <div style={{ width: 500, height: 400, background: '#f5f5f5', borderRadius: 8, overflow: 'hidden' }}>
            {product.images?.length > 0 ? (
              <img src={product.images[currentImage]?.image_url} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ccc', fontSize: 64 }}>🖼</div>
            )}
          </div>
          {product.images?.length > 1 && (
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              {product.images.map((img, idx) => (
                <div
                  key={img.id}
                  onClick={() => setCurrentImage(idx)}
                  style={{
                    width: 80, height: 80, borderRadius: 4, overflow: 'hidden', cursor: 'pointer',
                    border: idx === currentImage ? '2px solid #1677ff' : '2px solid #f0f0f0',
                  }}
                >
                  <img src={img.image_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 商品信息 */}
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: 24, marginBottom: 12 }}>{product.name}</h1>
          {product.category && (
            <div style={{ color: '#999', marginBottom: 16 }}>分类：{product.category.name}</div>
          )}
          <div style={{ color: '#f5222d', fontSize: 28, fontWeight: 600, marginBottom: 20 }}>
            {selectedSku ? `¥${selectedSku.price}` : (product.min_price != null ? `¥${product.min_price}` : '暂无价格')}
          </div>

          {product.description && (
            <div style={{ marginBottom: 20, lineHeight: 1.8, color: '#333' }}>{product.description}</div>
          )}

          {/* SKU选择 */}
          {product.skus?.length > 0 && (
            <div style={{ marginBottom: 20 }}>
              <div style={{ marginBottom: 8, fontWeight: 500 }}>规格：</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {product.skus.map(sku => (
                  <button
                    key={sku.id}
                    onClick={() => setSelectedSku(sku)}
                    style={{
                      padding: '6px 16px',
                      border: selectedSku?.id === sku.id ? '2px solid #1677ff' : '1px solid #d9d9d9',
                      borderRadius: 4,
                      background: selectedSku?.id === sku.id ? '#e6f4ff' : '#fff',
                      cursor: 'pointer',
                    }}
                  >
                    {sku.spec_name} (库存: {sku.stock})
                  </button>
                ))}
              </div>
              {selectedSku && selectedSku.stock === 0 && (
                <div style={{ color: '#999', marginTop: 8 }}>该规格已售罄</div>
              )}
            </div>
          )}

          {/* 售罄状态 */}
          {product.sold_out && (
            <div style={{ background: '#fffbe6', border: '1px solid #ffe58f', padding: '8px 12px', borderRadius: 4, marginBottom: 20, color: '#d48806' }}>
              该商品已售罄
            </div>
          )}

          {/* 操作按钮 */}
          <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
            <button
              onClick={handleFavorite}
              style={{ padding: '10px 24px', border: '1px solid #d9d9d9', borderRadius: 6, background: '#fff', cursor: 'pointer' }}
            >
              收藏
            </button>
            <button
              onClick={() => navigate(`/edit/${product.id}`)}
              style={{ padding: '10px 24px', border: 'none', borderRadius: 6, background: '#1677ff', color: '#fff', cursor: 'pointer' }}
            >
              编辑
            </button>
          </div>
        </div>
      </div>

      {/* 工艺介绍 */}
      {product.craft_intro && (
        <div style={{ marginTop: 40, padding: 24, background: '#fafafa', borderRadius: 8 }}>
          <h3 style={{ marginBottom: 12 }}>工艺介绍</h3>
          <div style={{ lineHeight: 1.8, color: '#555' }}>{product.craft_intro}</div>
        </div>
      )}

      {/* 传承人信息 */}
      {product.artisan_info && (
        <div style={{ marginTop: 20, padding: 24, background: '#fafafa', borderRadius: 8 }}>
          <h3 style={{ marginBottom: 12 }}>传承人信息</h3>
          <div style={{ lineHeight: 1.8, color: '#555' }}>{product.artisan_info}</div>
        </div>
      )}
    </div>
  );
}
