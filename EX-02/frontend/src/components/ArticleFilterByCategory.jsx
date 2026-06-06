import { useEffect, useState } from 'react';
import axios from 'axios'
export default function ArticleFilterByCategory() {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([])
  const [selectCatgory, setSelectCategory] = useState("");
  // Fetch all articles when component mounts
  useEffect(() => {
    fetchArticles();
    fetchCategories()
  }, []);

  const fetchArticles = async () => {
    // Fetch articles from the API
          axios.get('http://localhost:3000/article')
      .then(res => {
        setArticles(res.data)
        setDisplayArticle(res.data) })
      .catch(err => console.log(err))
  };

  const fetchCategories = async () => {
    // Fetch categories from the API
    axios.get('http://localhost:3000/categories')
    .then(res => setCategories(res.data))
    .catch(err => console.log(err)) 
  }
  const [displayedArticles, setDisplayArticle] = useState([])
  return (
    <div>
      <h2>Articles</h2>
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <label htmlFor="categoryFilter">Filter by Category:</label>
        <select id="categoryFilter" value={selectCatgory} onChange={(e) => setSelectCategory(e.target.value)}>
          <option value="">All Categories</option>
           {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>

        <button
          onClick={() => {
            // Logic to apply filters
            setDisplayArticle(selectCatgory ? 
              articles.filter(item => item.categoryId == selectCatgory)
              : 
              articles)
          }}
        >Apply Filters</button> 
        <button
          onClick={() => {
            // Logic to reset filters
            setSelectCategory ("")
            setDisplayArticle(articles)
          }}
        >Reset Filters</button>
      </div>

      <ul>
        {displayedArticles.map(article => (
          <li key={article.id}>
            <strong>{article.title}</strong> <br />
            <small>By Journalist #{article.journalistId} | Category #{article.categoryId}</small><br />
            <button disabled>Delete</button>
            <button disabled>Update</button>
            <button disabled>View</button>
          </li>
        ))}
      </ul>
    </div>
  );
}