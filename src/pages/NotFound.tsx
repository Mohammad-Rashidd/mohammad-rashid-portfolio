import { Link } from "react-router";

function NotFound() {
  return (
    <main>
      <h1>404 - Page Not Found</h1>
      <Link to="/">Return Home</Link>
    </main>
  );
}

export default NotFound;
