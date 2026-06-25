import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductDetail, createProduct, updateProduct, getCategoryList } from '../utils/api';

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [form, setForm] = useState({
    name: '',
    category_id: '',
    description: '',
    craft_intro: '',
    artisan_info: '',
  });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadCategories();
    if (isEdit) {
      loadProduct();
    }
  }, [id]);

  const loadCategories = async () => {
    try {
      const res = await getCategoryList();
      setCategories(res.data || []);
    } catch {}
  };

  const loadProduct = async () => {
    setLoading(true);
    try {
      const res = await getProductDetail(id);
      if (res.data) {
        setForm({
          name: res.data.name || '',
          category_id: res.data.category_id || '',
          description: res.data.description || '',
          craft_intro: res.data.craft_intro || '',
          artisan_info: res.data.artisan_info || '',
        });
      }
    } catch {} finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      alert('请输入商品名称');
      return;
    }
    if (!form.category_id) {
      alert('请选择分类');
      return;
    }

    setSubmitting(true);
    try {
      const data = { ...form, category_id: Number(form.category_id) };
      if (isEdit) {
        await updateProduct(id, data);
        alert('更新成功');
      } else {
        await createProduct(data);
        alert('创建成功');
      }
      navigate('/list');
    } catch {
      alert('操作失败');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: 80, color: '#999' }}>加载中...</div>;
  }

  const inputStyle = {
    width: '100%',
    padding: '8px 12px',
    border: '1px solid #d9d9d9',
    borderRadius: 6,
    fontSize: 14,
    boxSizing: 'border-box',
  };

  const labelStyle = {
    display: 'block',
    marginBottom: 6,
    fontWeight: 500,
    fontSize: 14,
  };

  const formItemStyle = {
    marginBottom: 20,
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 20 }}>
      <h2 style={{ marginBottom: 24 }}>{isEdit ? '编辑商品' : '新增商品'}</h2>

      <form onSubmit={handleSubmit}>
        <div style={formItemStyle}>
          <label style={labelStyle}>商品名称 *</label>
          <input style={inputStyle} value={form.name} onChange={e => handleChange('name', e.target.value)} placeholder="请输入商品名称" />
        </div>

        <div style={formItemStyle}>
          <label style={labelStyle}>商品分类 *</label>
          <select style={inputStyle} value={form.category_id} onChange={e => handleChange('category_id', e.target.value)}>
            <option value="">请选择分类</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div style={formItemStyle}>
          <label style={labelStyle}>商品描述</label>
          <textarea style={{ ...inputStyle, height: 100, resize: 'vertical' }} value={form.description} onChange={e => handleChange('description', e.target.value)} placeholder="请输入商品描述" />
        </div>

        <div style={formItemStyle}>
          <label style={labelStyle}>工艺介绍</label>
          <textarea style={{ ...inputStyle, height: 100, resize: 'vertical' }} value={form.craft_intro} onChange={e => handleChange('craft_intro', e.target.value)} placeholder="请输入工艺介绍" />
        </div>

        <div style={formItemStyle}>
          <label style={labelStyle}>传承人信息</label>
          <textarea style={{ ...inputStyle, height: 100, resize: 'vertical' }} value={form.artisan_info} onChange={e => handleChange('artisan_info', e.target.value)} placeholder="请输入传承人信息" />
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button
            type="button"
            onClick={() => navigate('/list')}
            style={{ padding: '10px 32px', border: '1px solid #d9d9d9', borderRadius: 6, background: '#fff', cursor: 'pointer', fontSize: 14 }}
          >
            取消
          </button>
          <button
            type="submit"
            disabled={submitting}
            style={{ padding: '10px 32px', border: 'none', borderRadius: 6, background: '#1677ff', color: '#fff', cursor: 'pointer', fontSize: 14, opacity: submitting ? 0.6 : 1 }}
          >
            {submitting ? '提交中...' : (isEdit ? '保存修改' : '创建商品')}
          </button>
        </div>
      </form>
    </div>
  );
}
