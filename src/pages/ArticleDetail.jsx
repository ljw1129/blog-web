import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { articleApi, commentApi } from '../api'

function ArticleDetail() {
  const { id } = useParams()
  const [article, setArticle] = useState(null)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchArticle()
    fetchComments()
  }, [id])

  const fetchArticle = async () => {
    try {
      const response = await articleApi.getById(id)
      if (response.data.code === 200) {
        setArticle(response.data.data)
      }
    } catch (error) {
      console.error('Failed to fetch article:', error)
    }
    setLoading(false)
  }

  const fetchComments = async () => {
    try {
      const response = await commentApi.list(id)
      if (response.data.code === 200) {
        setComments(response.data.data)
      }
    } catch (error) {
      console.error('Failed to fetch comments:', error)
    }
  }

  const handleSubmitComment = async (e) => {
    e.preventDefault()
    if (!newComment.trim()) return

    try {
      const response = await commentApi.create(id, { content: newComment })
      if (response.data.code === 200) {
        setNewComment('')
        fetchComments()
      }
    } catch (error) {
      console.error('Failed to post comment:', error)
    }
  }

  const formatDate = (date) => {
    if (!date) return ''
    return new Date(date).toLocaleString('zh-CN')
  }

  if (loading) {
    return <div>加载中...</div>
  }

  if (!article) {
    return <div>文章不存在</div>
  }

  return (
    <div>
      <div className="article-detail">
        <h1>{article.title}</h1>
        <div className="meta">
          <span>浏览: {article.viewCount || 0}</span>
          <span> • </span>
          <span>{formatDate(article.createTime)}</span>
        </div>
        <div
          className="content"
          dangerouslySetInnerHTML={{ __html: article.content }}
        >
        </div>
      </div>

      <div className="comment-section">
        <h3>评论 ({comments.length})</h3>

        <form className="comment-form" onSubmit={handleSubmitComment}>
          <textarea
            placeholder="写下你的评论..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <button type="submit">发表评论</button>
        </form>

        <ul className="comment-list">
          {comments.map((comment) => (
            <li key={comment.id} className="comment-item">
              <div className="comment-content">{comment.content}</div>
              <div className="comment-meta">
                <span>{formatDate(comment.createTime)}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default ArticleDetail
