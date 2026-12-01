
import React from 'react'
import { Link } from 'react-router-dom'

const Article = ({ id, title, date, preview }) => {
  return (
    <article className="article">
      <h3>
        <Link to={`/articles/${id}`}>
          {title}
        </Link>
      </h3>

      <small>{date}</small>
      <p>{preview}</p>

      <Link to={`/articles/${id}`} className="read-more">
        Read article →
      </Link>
    </article>
  )
}

export default Article
