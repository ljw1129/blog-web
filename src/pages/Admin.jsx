import { useState, useEffect } from 'react'
import { articleApi, categoryApi } from '../api'

function Admin() {
  const [articles, setArticles] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    content: '',
    categoryId: '',
    status: 1
  })
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    fetchArticles()
    fetchCategories()
  }, [])

  const fetchArticles = async () => {
    try {
      const response = await articleApi.list({ page: 1, size: 100 })
      if (response.data.code === 200) {
        setArticles(response.data.data.records)
      }
    } catch (error) {
      console.error('Failed to fetch articles:', error)
    }
    setLoading(false)
  }

  const fetchCategories = async () => {
    try {
      const response = await categoryApi.list()
      if (response.data.code === 200) {
        setCategories(response.data.data)
      }
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        await articleApi.update(editingId, formData)
      } else {
        await articleApi.create(formData)
      }
      setFormData({
        title: '',
        summary: '',
        content: '',
        categoryId: '',
        status: 1
      })
      setEditingId(null)
      fetchArticles()
    } catch (error) {
      console.error('Failed to save article:', error)
    }
  }

  const handleEdit = (article) => {
    setFormData({
      title: article.title,
      summary: article.summary,
      content: article.content,
      categoryId: article.categoryId || '',
      status: article.status
    })
    setEditingId(article.id)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('确定要删除这篇文章吗？')) return
    try {
      await articleApi.delete(id)
      fetchArticles()
    } catch (error) {
      console.error('Failed to delete article:', error)
    }
  }

  const handleCancel = () => {
    setFormData({
      title: '',
      summary: '',
      content: '',
      categoryId: '',
      status: 1
    })
    setEditingId(null)
  }

  if (loading) {
    return <div>加载中...</div>
  }

  return (
    <div className="admin-section">
      <h2>文章管理</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
        <div>
          <h3>{editingId ? '编辑文章' : '新建文章'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>标题</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>摘要</label>
              <input
                type="text"
                value={formData.summary}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>分类</label>
              <select
                value={formData.categoryId}
                onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
              >
                <option value="">请选择</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>内容</label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>状态</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: parseInt(e.target.value) })}
              >
                <option value={1}>发布</option>
                <option value={0}>草稿</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginRight: '1rem' }}>
              {editingId ? '更新' : '创建'}
            </button>
            {editingId && (
              <button type="button" className="btn" onClick={handleCancel}>
                取消
              </button>
            )}
          </form>
        </div>

        <div>
          <h3>文章列表</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left' }}>
                <th>标题</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {articles.map((article) => (
                <tr key={article.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '0.5rem 0' }}>{article.title}</td>
                  <td>{article.status === 1 ? '已发布' : '草稿'}</td>
                  <td>
                    <button
                      onClick={() => handleEdit(article)}
                      style={{ marginRight: '0.5rem', color: '#1890ff', background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                      编辑
                    </button>
                    <button
                      onClick={() => handleDelete(article.id)}
                      style={{ color: '#ff4d4f', background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                      删除
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Admin
