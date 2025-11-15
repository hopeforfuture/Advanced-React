import { useState, useEffect } from "react";

const useHookBasics = () => {
  // state
  const [news, setNews] = useState([]);
  //set search query
  const [searchQuery, setSearchQuery] = useState("react");
  const [loading, setLoading] = useState(false);
  const [url, setUrl] = useState(
    "http://hn.algolia.com/api/v1/search?query=react"
  );
  // fetch news
  const fetchNews = () => {
    setLoading(true);
    fetch(url)
      .then((result) => result.json())
      .then((data) => (setNews(data.hits), setLoading(false)))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchNews();
  }, [url]);

  const handleChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUrl(`http://hn.algolia.com/api/v1/search?query=${searchQuery}`);
  };

  const showLoading = () => {
    return loading ? <h2>Loading...</h2> : false;
  };

  const searchForm = () => {
    return (
      <form onSubmit={handleSubmit}>
        <input type="text" value={searchQuery} onChange={handleChange} />
        <button style={{ marginLeft: "10px" }}>Search</button>
      </form>
    );
  };

  const showNews = () => {
    return news.map((n, i) => {
      return <p key={i}>{n.title}</p>;
    });
  };

  return (
    <div>
      <h2>News</h2>
      {showLoading()}
      {searchForm()}
      {showNews()}
    </div>
  );
};

export default useHookBasics;
