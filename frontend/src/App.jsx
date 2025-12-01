import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000";
function App() {
  const [book, setBook] = useState([]);

  const fetchData = async () => {
    const response = await axios.get(`${API}/api/book`);
    setBook(response.data.newBook);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <button onClick={async () => {
        await axios.get(`${API}/api/create-book`);
        fetchData();
      }}>
        Create new book
      </button>

      <button onClick={async () => {
        await axios.get(`${API}/api/delete-book`);
        fetchData();
      }}>
        Delete all book
      </button>

      <h1>This is frontend connected with database:</h1>

      {book.length === 0 ? (
        <div>Database is empty.</div>
      ) : (
        book.map((b, index) => (
          <div
            key={index}
            className="book-item"
            style={{
              padding: "10px",
              border: "1px solid #ddd",
              marginBottom: "10px",
            }}
          >
            <span
              className="book-title"
              title={b.title}
              style={{
                display: "block",
                fontWeight: "bold",
                marginBottom: "5px",
              }}
            >
              {b.title}
            </span>
            <span
              className="book-caption"
              title={b.caption}
              style={{ display: "block", color: "#666" }}
            >
              {b.caption}
            </span>
          </div>
        ))
      )}
    </>
  );
}

export default App;
