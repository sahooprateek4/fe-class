# Classflow — FE class

Open **public/index.html** directly in a browser. No build step or dependencies.

To serve the same files over HTTP with JDK 17 or later, run `java Server.java` from the project root and open http://127.0.0.1:8080. Stop with Ctrl+C.

- `public/index.html` contains the dashboard structure.
- `public/style.css` controls desktop and mobile layouts.
- `public/app.js` contains sample data, icons, the circuit diagram and interactions.
- `Server.java` serves the three frontend files on loopback.

The demo uses sample records. Likes, comments, saved posts, practice answers and quiz results stay in browser storage when available. File and HTTP previews use separate storage. No authentication, shared database or real submissions are connected.
