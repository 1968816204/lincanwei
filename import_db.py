#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import pymysql
import sys

def execute_sql_file(cursor, filepath):
    """执行SQL文件"""
    with open(filepath, 'r', encoding='utf-8') as f:
        sql_content = f.read()
    
    # 移除注释行
    lines = []
    for line in sql_content.split('\n'):
        line = line.strip()
        if line and not line.startswith('--'):
            lines.append(line)
    
    # 重新组合并分割语句
    sql_content = '\n'.join(lines)
    statements = sql_content.split(';')
    
    for i, statement in enumerate(statements):
        statement = statement.strip()
        if statement:
            # 跳过 CREATE DATABASE 语句
            if 'CREATE DATABASE' in statement.upper():
                continue
            # 跳过 DROP DATABASE 语句
            if 'DROP DATABASE' in statement.upper():
                continue
            try:
                cursor.execute(statement)
                # 如果是 INSERT 语句，打印执行结果
                if 'INSERT' in statement.upper():
                    print(f"  Executed INSERT statement {i+1}")
            except pymysql.Error as e:
                print(f"Error executing statement {i+1}: {statement[:100]}...")
                print(f"Error: {e}")
                raise

def main():
    try:
        # 连接MySQL
        conn = pymysql.connect(
            host='localhost',
            user='root',
            password='123456',
            charset='utf8mb4'
        )
        
        cursor = conn.cursor()
        
        # 删除并创建数据库
        print("Dropping existing database...")
        cursor.execute("DROP DATABASE IF EXISTS wudong_line")
        
        print("Creating database with utf8mb4...")
        cursor.execute("CREATE DATABASE wudong_line DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci")
        
        cursor.execute("USE wudong_line")
        
        # 导入表结构
        print("Importing schema...")
        execute_sql_file(cursor, 'd:/第4组软件设计/wudong-line-booking-backend/sql/wudong_line.sql')
        
        # 导入测试数据
        print("Importing test data...")
        execute_sql_file(cursor, 'd:/第4组软件设计/wudong-line-booking-backend/sql/wudong_line_data.sql')
        
        conn.commit()
        
        # 验证数据
        print("\nVerifying data...")
        cursor.execute("SELECT id, name FROM line_category LIMIT 5")
        print("\nline_category:")
        for row in cursor.fetchall():
            print(f"  {row[0]}: {row[1]}")
        
        cursor.execute("SELECT id, title FROM line LIMIT 3")
        print("\nline:")
        for row in cursor.fetchall():
            print(f"  {row[0]}: {row[1]}")
        
        print("\n✓ Database imported successfully!")
        
        cursor.close()
        conn.close()
        
    except Exception as e:
        print(f"\n✗ Error: {e}", file=sys.stderr)
        sys.exit(1)

if __name__ == '__main__':
    main()
