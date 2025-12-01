import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [book, setBook] = useState([]);

  const fetchData = async () => {
    const response = await axios.get("http://backend:5000/api/book");
    console.log(response.data.newBook);
    setBook(response.data.newBook);
  };
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <button
        onClick={async () =>
          await axios.get("http://backend:5000/api/create-book")
        }
      >
        Create new book
      </button>
      <button
        onClick={async () =>
          await axios.get("http://backend:5000/api/delete-book")
        }
      >
        Delete all book
      </button>
      <h1>This is frontend connected with databse:</h1>
      {book.length === 0 ? (
        <div>Databse is epmty.</div>
      ) : (
        book.map((b, index) => {
          return (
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
          );
        })
      )}
    </>
  );
}

export default App;
