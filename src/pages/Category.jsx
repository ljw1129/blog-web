import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { categoryApi } from '../api'

function Category() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await categoryApi.list()
      if (response.data.code === 200) {
        setCategories(response.data.data)
      }
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    }
    setLoading(false)
  }

  if (loading) {
    return <div>加载中...</div>
  }

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>分类</h2>
      <div className="category-list">
        {categories.length === 0 ? (
          <p>暂无分类</p>
        ) : (
          categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.id}`}
              className="category-card"
            >
              <h3>{category.name}</h3>
              <p>{category.description}</p>
            </Link>
          ))
        )}
      </div>
    </div>
  )
}

export default Category
