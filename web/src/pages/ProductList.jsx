import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProductList, getCategoryList } from '../utils/api';

export default function ProductList() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const pageSize = 12;

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadProducts();
  }, [page, categoryId]);

  const loadCategories = async () => {
    try {
      const res = await getCategoryList();
      setCategories(res.data || []);
    } catch {}
  };

  const loadProducts = async () => {
    setLoading(true);
    try {
      const params = { page, pageSize };
      if (keyword) params.keyword = keyword;
      if (categoryId) params.categoryId = categoryId;
      const res = await getProductList(params);
      setProducts(res.data?.list || []);
      setTotal(res.data?.total || 0);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setPage(1);
    loadProducts();
  };

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: 20 }}>
      <h1 style={{ textAlign: 'center', marginBottom: 30 }}>乌东非遗商品</h1>

      {/* 搜索筛选栏 */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        <input
          type="text"
          placeholder="搜索商品名称..."
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
          style={{ flex: 1, padding: '8px 12px', border: '1px solid #d9d9d9', borderRadius: 6 }}
        />
        <select
          value={categoryId}
          onChange={e => { setCategoryId(e.target.value); setPage(1); }}
          style={{ padding: '8px 12px', border: '1px solid #d9d9d9', borderRadius: 6 }}
        >
          <option value="">全部分类</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <button onClick={handleSearch} style={{ padding: '8px 20px', background: '#1677ff', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
          搜索
        </button>
        <button onClick={() => navigate('/edit')} style={{ padding: '8px 20px', background: '#52c41a', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
          + 新增商品
        </button>
      </div>

      {/* 加载状态 */}
      {loading && <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>加载中...</div>}

      {/* 空状态 */}
      {!loading && products.length === 0 && (
        <div style={{ textAlign: 'center', padding: 80, color: '#999' }}>暂无商品数据</div>
      )}

      {/* 商品列表 */}
      {!loading && products.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {products.map(product => (
            <div
              key={product.id}
              onClick={() => navigate(`/detail/${product.id}`)}
              style={{
                border: '1px solid #f0f0f0',
                borderRadius: 8,
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'box-shadow 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
            >
              <div style={{ height: 200, background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {product.images?.length > 0 ? (
                  <img src={product.images[0].image_url} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span style={{ color: '#ccc', fontSize: 48 }}>🖼</span>
                )}
              </div>
              <div style={{ padding: 12 }}>
                <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 8, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {product.name}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#f5222d', fontWeight: 600 }}>
                    {product.min_price != null ? `¥${product.min_price}` : '暂无价格'}
                  </span>
                  {product.sold_out && (
                    <span style={{ color: '#999', fontSize: 12, background: '#f5f5f5', padding: '2px 8px', borderRadius: 4 }}>售罄</span>
                  )}
                </div>
                {product.category && (
                  <div style={{ marginTop: 8, fontSize: 12, color: '#999' }}>{product.category.name}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 分页 */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 20 }}>
          <button disabled={page <= 1} onClick={() => setPage(page - 1)} style={{ padding: '6px 16px', cursor: page <= 1 ? 'not-allowed' : 'pointer' }}>上一页</button>
          <span style={{ lineHeight: '32px' }}>{page} / {totalPages}</span>
          <button disabled={page >= totalPages} onClick={() => setPage(page + 1)} style={{ padding: '6px 16px', cursor: page >= totalPages ? 'not-allowed' : 'pointer' }}>下一页</button>
        </div>
      )}
    </div>
  );
}
