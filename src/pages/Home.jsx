import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { articleApi } from '../api'

function Home() {
  const { id: categoryId } = useParams()
  const [articles, setArticles] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchArticles()
  }, [page, categoryId])

  const fetchArticles = async () => {
    setLoading(true)
    try {
      const params = { page, size: 10 }
      if (categoryId) params.categoryId = categoryId
      const response = await articleApi.list(params)
      if (response.data.code === 200) {
        setArticles(response.data.data.records)
        setTotalPages(response.data.data.totalPages)
      }
    } catch (error) {
      console.error('Failed to fetch articles:', error)
    }
    setLoading(false)
  }

  const formatDate = (date) => {
    if (!date) return ''
    return new Date(date).toLocaleDateString('zh-CN')
  }

  if (loading) {
    return <div>加载中...</div>
  }

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>
        {categoryId ? '分类文章' : '最新文章'}
      </h2>
      <div className="article-list">
        {articles.length === 0 ? (
          <p>暂无文章</p>
        ) : (
          articles.map((article) => (
            <div key={article.id} className="article-card">
              <h2>
                <Link to={`/article/${article.id}`}>{article.title}</Link>
              </h2>
              <div className="meta">
                <span>浏览: {article.viewCount || 0}</span>
                <span> • </span>
                <span>{formatDate(article.createTime)}</span>
              </div>
              <p className="summary">{article.summary}</p>
              <Link to={`/article/${article.id}`} className="read-more">
                阅读全文
              </Link>
            </div>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
          >
            上一页
          </button>
          <span style={{ padding: '0.5rem 1rem' }}>
            {page} / {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage(page + 1)}
          >
            下一页
          </button>
        </div>
      )}
    </div>
  )
}

export default Home
