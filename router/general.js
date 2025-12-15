const express = require("express");
let books = require("../books.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();
const axios = require("axios");

public_users.post("/register", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "Username and password are required" });
  }

  if (!isValid(username)) {
    return res.status(400).json({ message: "User already exists!" });
  }

  users.push({ username: username, password: password });
  return res
    .status(200)
    .json({ message: "User successfully registered. Now you can login" });
});

// Get the book list available in the shop
public_users.get("/", function (req, res) {
  res.send(JSON.stringify(books, null, 4));
});

// Get book details based on ISBN
public_users.get("/isbn/:isbn", function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    res.send(books[isbn]);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

// Get book details based on author
public_users.get("/author/:author", function (req, res) {
  const author = req.params.author;
  let booksByAuthor = [];

  for (let isbn in books) {
    if (books[isbn].author.toLowerCase() === author.toLowerCase()) {
      booksByAuthor.push({
        isbn: isbn,
        title: books[isbn].title,
        author: books[isbn].author,
        reviews: books[isbn].reviews,
      });
    }
  }

  if (booksByAuthor.length > 0) {
    res.send(booksByAuthor);
  } else {
    res.status(404).json({ message: "No books found for this author" });
  }
});

// Get all books based on title
public_users.get("/title/:title", function (req, res) {
  const title = req.params.title;
  let booksByTitle = [];

  for (let isbn in books) {
    if (books[isbn].title.toLowerCase().includes(title.toLowerCase())) {
      booksByTitle.push({
        isbn: isbn,
        title: books[isbn].title,
        author: books[isbn].author,
        reviews: books[isbn].reviews,
      });
    }
  }

  if (booksByTitle.length > 0) {
    res.send(booksByTitle);
  } else {
    res.status(404).json({ message: "No books found with this title" });
  }
});

// Get book review
public_users.get("/review/:isbn", function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    res.send(books[isbn].reviews);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

// ========== ASYNC/AWAIT AND PROMISES IMPLEMENTATION ==========

// Task 10: Get all books using async/await
public_users.get("/async/books", async function (req, res) {
  try {
    // Simulate async operation
    const getAllBooks = () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          resolve(books);
        }, 100);
      });
    };

    const allBooks = await getAllBooks();
    res.send(JSON.stringify(allBooks, null, 4));
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error retrieving books", error: error.message });
  }
});

// Task 11: Get book details based on ISBN using Promises
public_users.get("/async/isbn/:isbn", function (req, res) {
  const isbn = req.params.isbn;

  const getBookByISBN = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (books[isbn]) {
        resolve(books[isbn]);
      } else {
        reject({ message: "Book not found" });
      }
    }, 100);
  });

  getBookByISBN
    .then((book) => res.send(book))
    .catch((error) => res.status(404).json(error));
});

// Task 12: Get book details based on Author using Promises
public_users.get("/async/author/:author", function (req, res) {
  const author = req.params.author;

  const getBooksByAuthor = new Promise((resolve, reject) => {
    setTimeout(() => {
      let booksByAuthor = [];
      for (let isbn in books) {
        if (books[isbn].author.toLowerCase() === author.toLowerCase()) {
          booksByAuthor.push({
            isbn: isbn,
            title: books[isbn].title,
            author: books[isbn].author,
            reviews: books[isbn].reviews,
          });
        }
      }

      if (booksByAuthor.length > 0) {
        resolve(booksByAuthor);
      } else {
        reject({ message: "No books found for this author" });
      }
    }, 100);
  });

  getBooksByAuthor
    .then((books) => res.send(books))
    .catch((error) => res.status(404).json(error));
});

// Task 13: Get book details based on Title using Promises
public_users.get("/async/title/:title", function (req, res) {
  const title = req.params.title;

  const getBooksByTitle = new Promise((resolve, reject) => {
    setTimeout(() => {
      let booksByTitle = [];
      for (let isbn in books) {
        if (books[isbn].title.toLowerCase().includes(title.toLowerCase())) {
          booksByTitle.push({
            isbn: isbn,
            title: books[isbn].title,
            author: books[isbn].author,
            reviews: books[isbn].reviews,
          });
        }
      }

      if (booksByTitle.length > 0) {
        resolve(booksByTitle);
      } else {
        reject({ message: "No books found with this title" });
      }
    }, 100);
  });

  getBooksByTitle
    .then((books) => res.send(books))
    .catch((error) => res.status(404).json(error));
});

module.exports.general = public_users;
