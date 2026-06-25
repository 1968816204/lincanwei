import { useState, useEffect } from 'react';
import { Table, Button, Input, Select, Switch, Space, Modal, Form, InputNumber, message, Popconfirm, Tag } from 'antd';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { getProductList, createProduct, updateProduct, deleteProduct, toggleProductStatus, getCategoryList } from '../utils/api';

const { TextArea } = Input;

export default function ProductManage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState(undefined);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form] = Form.useForm();

  const pageSize = 10;

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadProducts();
  }, [page, statusFilter]);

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
      const res = await getProductList(params);
      let list = res.data?.list || [];
      if (statusFilter !== undefined) {
        list = list.filter(p => p.status === statusFilter);
      }
      setProducts(list);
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

  const handleAdd = () => {
    setEditingId(null);
    form.resetFields();
    setModalOpen(true);
  };

  const handleEdit = (record) => {
    setEditingId(record.id);
    form.setFieldsValue({
      name: record.name,
      category_id: record.category_id,
      description: record.description,
      craft_intro: record.craft_intro,
      artisan_info: record.artisan_info,
    });
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      message.success('删除成功');
      loadProducts();
    } catch {
      message.error('删除失败');
    }
  };

  const handleToggleStatus = async (id) => {
    try {
      await toggleProductStatus(id);
      message.success('状态切换成功');
      loadProducts();
    } catch {
      message.error('操作失败');
    }
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (editingId) {
        await updateProduct(editingId, values);
        message.success('更新成功');
      } else {
        await createProduct(values);
        message.success('创建成功');
      }
      setModalOpen(false);
      loadProducts();
    } catch {
      message.error('操作失败');
    }
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '商品名称', dataIndex: 'name', ellipsis: true },
    {
      title: '分类',
      dataIndex: ['category', 'name'],
      render: (text) => text || '-',
      width: 100,
    },
    {
      title: '价格',
      dataIndex: 'min_price',
      render: (price) => price != null ? `¥${price}` : '-',
      width: 100,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (status, record) => (
        <Switch
          checked={status === 1}
          checkedChildren="在售"
          unCheckedChildren="下架"
          onChange={() => handleToggleStatus(record.id)}
        />
      ),
    },
    {
      title: '售罄',
      dataIndex: 'sold_out',
      width: 80,
      render: (soldOut) => soldOut ? <Tag color="warning">售罄</Tag> : <Tag color="success">有货</Tag>,
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
      width: 180,
      render: (text) => text ? new Date(text).toLocaleString() : '-',
    },
    {
      title: '操作',
      width: 180,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" onClick={() => handleEdit(record)}>编辑</Button>
          <Popconfirm title="确认删除?" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" size="small" danger>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <Space>
          <Input
            placeholder="搜索商品名称"
            value={keyword}
            onChange={e => setKeyword(e.target.value)}
            onPressEnter={handleSearch}
            prefix={<SearchOutlined />}
            style={{ width: 240 }}
          />
          <Select
            placeholder="状态筛选"
            value={statusFilter}
            onChange={v => { setStatusFilter(v); setPage(1); }}
            allowClear
            style={{ width: 120 }}
            options={[
              { label: '在售', value: 1 },
              { label: '下架', value: 0 },
            ]}
          />
          <Button onClick={handleSearch}>搜索</Button>
        </Space>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>新增商品</Button>
      </div>

      <Table
        columns={columns}
        dataSource={products}
        rowKey="id"
        loading={loading}
        pagination={{
          current: page,
          pageSize,
          total,
          onChange: setPage,
          showTotal: (total) => `共 ${total} 条`,
        }}
      />

      <Modal
        title={editingId ? '编辑商品' : '新增商品'}
        open={modalOpen}
        onOk={handleSubmit}
        onCancel={() => setModalOpen(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="商品名称" rules={[{ required: true, message: '请输入商品名称' }]}>
            <Input placeholder="请输入商品名称" />
          </Form.Item>
          <Form.Item name="category_id" label="商品分类" rules={[{ required: true, message: '请选择分类' }]}>
            <Select placeholder="请选择分类" options={categories.map(c => ({ label: c.name, value: c.id }))} />
          </Form.Item>
          <Form.Item name="description" label="商品描述">
            <TextArea rows={3} placeholder="请输入商品描述" />
          </Form.Item>
          <Form.Item name="craft_intro" label="工艺介绍">
            <TextArea rows={3} placeholder="请输入工艺介绍" />
          </Form.Item>
          <Form.Item name="artisan_info" label="传承人信息">
            <TextArea rows={3} placeholder="请输入传承人信息" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
