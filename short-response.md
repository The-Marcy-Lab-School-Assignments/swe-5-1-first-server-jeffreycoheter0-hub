# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

---

## Question 1: Server Basics

What does it mean for a server to be "listening"? In your answer, explain the roles of **host**, **port**, and **localhost**.

**Your answer here**:
When a server is “listening,” it means the server is actively waiting for incoming data/requests from a client so it can respond. A **host** is often described as the machine's network address. A **port** is a number that identifies a specific application/process on the host. Ex, `localhost: 8080(port number)`. **localhost** refers to the local device running the server, instead of a remote one.

---

## Question 2: req and res

In the callback passed to `http.createServer((req, res) => { ... })`, what are `req` and `res`? Give at least one example of a property or method from each, and explain what it does.

**Your answer here**:
In the callback passed to `http.createServer((req, res) => { ... })`, `req` represents the incoming request object from the client, including details like the URL and HTTP method. For example, `req.method` indicates whether the request is a GET or POST. 

`res` is the server response object, which is used to send data back to the client. For example, `res.end()` is used to finish the response. 

---

## Question 3: Routing

What is **routing** in the context of a server, and how do you implement it using `node:http`? Why is it important to use `return` after calling `res.end()`?

**Your answer here**:
**Routing** is determining how a server responds to a URL and HTTP method request. It is essential to use `return` after calling `res.end()` because `res.end()` informs the server that you are finished sending a response, but it may still look for other requests, potentially causing errors. `return` ensures the function stops executing.