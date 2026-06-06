import { useEffect, useState } from 'react';
import axios from 'axios';
import { Routes, Route, Link, useNavigate,  } from 'react-router-dom';

export default function ArticleList() {
  const [articles, setArticles] = useState([]);
  const Navigate = useNavigate()
  // Fetch all articles when component mounts
  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    // Fetch articles from the API
      axios.get('http://localhost:3000/article')
      .then(res => setArticles(res.data) )
      .catch(err => console.log(err))
  };

  const deleteArticle = async (id) => {
    // Delete an article by ID

    axios.delete(`http://localhost:3000/article/${id}`)
    .then(() => {
      setArticles(articles.filter(article => article.id !== id ))
      console.log(`article with ${id} has been delete from the data`)})
    .catch(err => console.log(err))
    
  };

  return (
    <div>
      {/* Navigation Links */}
      <nav style={{ marginBottom: '20px' }}>
        <Link to="/" style={{ marginRight: '10px' }}>📄 View Articles</Link>
        <Link to="/add"> ➕ Add Article</Link>
      </nav>

      <h2>Articles</h2>
      <ul>
        {articles.map(article => (
          <li key={article.id}>
            <strong>{article.title}</strong> <br />
            <small>By Journalist #{article.journalistId} | Category #{article.categoryId}</small><br />
            <button onClick={() => deleteArticle(article.id)}>Delete</button>
            <button onClick={() => {
              // Navigate to update article form with article ID /articles/update/${article.id}
             Navigate(`/update/${article.id}`,{replace : true})
            }}>Update</button>
            <button onClick={() => {
              // Navigate to view article details with article ID /articles/${article.id}
              Navigate(`/article/${article.id}`, {replace : true})
            }}>View</button>
          </li>
        ))}
      </ul>
    </div>
  );
}