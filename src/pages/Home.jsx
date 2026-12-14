import { Link } from "react-router";

function Home() {
  return (
    <div>
      <h1>Welcome</h1>
      <Link to="/movies">View Movies</Link>
    </div>
  );
}

export default Home;