
import React from 'react'
import { useParams, Link } from 'react-router-dom'

const ArticleDetail = ({ posts }) => {
  const { id } = useParams()

  const post = posts.find(
    (article) => article.id === Number(id)
  )

  if (!post) {
    return (
      <main className="article-detail">
        <h2>Article not found</h2>
        <Link to="/">Back to Home</Link>
      </main>
    )
  }

  return (
    <main className="article-detail">
      <Link to="/" className="back-link">
        ← Back to all articles
      </Link>

      <article>
        <h1>{post.title}</h1>
        <small>{post.date}</small>

        <div className="article-content">
          {post.content}
        </div>
      </article>
    </main>
  )
}

export default ArticleDetail
