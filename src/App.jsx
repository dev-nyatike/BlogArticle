
import React from 'react'
import { Routes, Route } from 'react-router-dom'

import hero from './assets/hero.png'
import Header from './components/Header'
import ArticleList from './components/ArticleList'
import ArticleDetail from './components/ArticleDetail'

import posts from './data/posts'
import './App.css'

function App() {
  return (
    <>
      <Header
        name="Dev Jerry"
        image={hero}
        about="Welcome to my blog"
      />

      <Routes>
        <Route
          path="/"
          element={<ArticleList posts={posts} />}
        />

        <Route
          path="/articles/:id"
          element={<ArticleDetail posts={posts} />}
        />
      </Routes>
    </>
  )
}

export default App
