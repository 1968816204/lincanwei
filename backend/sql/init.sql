-- 乌东文旅平台 - 衣·非遗商品模块
-- 数据库初始化脚本

CREATE DATABASE IF NOT EXISTS wudong DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE wudong;

-- 商品分类表
CREATE TABLE IF NOT EXISTS product_category (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL COMMENT '分类名称',
  sort_order INT DEFAULT 0 COMMENT '排序',
  is_deleted TINYINT DEFAULT 0 COMMENT '软删除标志',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) COMMENT '商品分类表';

-- 商品表
CREATE TABLE IF NOT EXISTS product (
  id INT PRIMARY KEY AUTO_INCREMENT,
  category_id INT NOT NULL COMMENT '分类ID',
  name VARCHAR(200) NOT NULL COMMENT '商品名称',
  description TEXT COMMENT '商品描述',
  craft_intro TEXT COMMENT '工艺介绍',
  artisan_info TEXT COMMENT '传承人信息',
  status TINYINT DEFAULT 1 COMMENT '状态：1在售 0下架',
  is_deleted TINYINT DEFAULT 0 COMMENT '软删除标志',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category_id (category_id),
  INDEX idx_status (status)
) COMMENT '商品表';

-- 商品SKU表
CREATE TABLE IF NOT EXISTS product_sku (
  id INT PRIMARY KEY AUTO_INCREMENT,
  product_id INT NOT NULL COMMENT '商品ID',
  spec_name VARCHAR(100) NOT NULL COMMENT '规格名称',
  price DECIMAL(10,2) NOT NULL COMMENT '价格',
  stock INT DEFAULT 0 COMMENT '库存',
  is_deleted TINYINT DEFAULT 0 COMMENT '软删除标志',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_product_id (product_id)
) COMMENT '商品SKU表';

-- 商品图片表
CREATE TABLE IF NOT EXISTS product_image (
  id INT PRIMARY KEY AUTO_INCREMENT,
  product_id INT NOT NULL COMMENT '商品ID',
  image_url VARCHAR(500) NOT NULL COMMENT '图片URL',
  sort_order INT DEFAULT 0 COMMENT '排序',
  is_deleted TINYINT DEFAULT 0 COMMENT '软删除标志',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_product_id (product_id)
) COMMENT '商品图片表';

-- 收藏表
CREATE TABLE IF NOT EXISTS product_favorite (
  id INT PRIMARY KEY AUTO_INCREMENT,
  product_id INT NOT NULL COMMENT '商品ID',
  user_id INT NOT NULL COMMENT '用户ID',
  is_deleted TINYINT DEFAULT 0 COMMENT '软删除标志',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_product_user (product_id, user_id)
) COMMENT '收藏表';

-- 管理员表
CREATE TABLE IF NOT EXISTS admin_user (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
  password VARCHAR(255) NOT NULL COMMENT '密码',
  is_deleted TINYINT DEFAULT 0 COMMENT '软删除标志',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) COMMENT '管理员表';

-- 插入默认管理员 (密码: admin123)
INSERT INTO admin_user (username, password) VALUES ('admin', 'admin123');

-- 插入示例分类
INSERT INTO product_category (name, sort_order) VALUES ('银饰', 1), ('蜡染', 2), ('刺绣', 3);
