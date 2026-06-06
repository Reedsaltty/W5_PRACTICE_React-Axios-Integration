import { useEffect, useState } from 'react';
import axios from 'axios'

export default function ArticleFilterByJournalist() {
  const [articles, setArticles] = useState([]);
  const [journalist, setJournalist] = useState([])
  const [selectedJournalist, setSelectedJournalist] = useState("")
  const [displayedArticle, setDisplayArticle] = useState([])
  // Fetch all articles when component mounts
  useEffect(() => {
    fetchArticles();
    fetchJournalists()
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

  

  return (
    <div>
      <h2>Articles</h2>
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <label htmlFor="journalistFilter">Filter by Journalist:</label>
        <select id="journalistFilter" value={selectedJournalist} onChange={(e) => setSelectedJournalist(e.target.value)}>
          <option value="">All Journalists</option>
          {journalist.map((j) => <option key={j.id} value={j.id} >{j.name}</option>)}
        </select>

        <button
          onClick={() => {
            // Logic to apply filters
            setDisplayArticle( selectedJournalist ? articles.filter(article => article.journalistId == selectedJournalist)
             :
            articles
          )
          }}
        >Apply Filters</button>
        <button
          onClick={() => {
            // Logic to reset filters
          }}
        >Reset Filters</button>
      </div>

      <ul>
        {displayedArticle.map(article => (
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