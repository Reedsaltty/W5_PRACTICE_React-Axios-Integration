import { useEffect, useState } from 'react';
import axios from 'axios' ;

export default function ArticleFilter() {
  const [articles, setArticles] = useState([]);
  const [journalist, setJournalist] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedJournalist,setSelectedJournalist] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [displayedArticles, setDisplayArticle]  = useState([])
  // Fetch all articles when component mounts
  useEffect(() => {
    fetchArticles();
    fetchJournalists();
    fetchCategories();
  }, []);

  const fetchArticles = async () => {
    // Fetch articles from the API
      axios.get('http://localhost:3000/article')
      .then(res => {
        setArticles(res.data)
        setDisplayArticle(res.data)  
      } )
      .catch(err => console.log(err))
  };

  const fetchJournalists = async () => {
    // Fetch journalists from the API
    axios.get('http://localhost:3000/journalist')
      .then(res => setJournalist(res.data) )
      .catch(err => console.log(err))
  };

  const fetchCategories = async () => {
    // Fetch categories from the API
    axios.get('http://localhost:3000/categories')
    .then(res => setCategories(res.data))
    .catch(err => console.log(err)) 
  }
  return (
    <div>
      <h2>Articles</h2>
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <label htmlFor="journalistFilter">Filter by Journalist:</label>
        <select id="journalistFilter" value={selectedJournalist} onChange={(e) => setSelectedJournalist(e.target.value)}>
          <option value="">All Journalists</option>
          {journalist.map((j) => <option key={j.id} value={j.id}>{j.name}</option>)}
        </select>

        <label htmlFor="categoryFilter">Filter by Category:</label>
        <select id="categoryFilter" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>

        <button
          onClick={() => {
            // Logic to apply filters
            setDisplayArticle(selectedCategory & selectedJournalist ?
              articles.filter(articles => articles.journalistId == selectedJournalist && articles.categoryId == selectedCategory ) 
              :
              articles  
            )
          }}
        >Apply Filters</button>
        <button
          onClick={() => {
            // Logic to reset filters
            setSelectedCategory("")
            setSelectedJournalist("")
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