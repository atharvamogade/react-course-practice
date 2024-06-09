import { Link } from "react-router-dom";
import PageNav from "../components/PageNav";

function Homepage() {
  return (
    <div>
      <PageNav />
      <p>Homepage</p>
      <Link to="/pricing">Pricing</Link>
    </div>
  );
}

export default Homepage;
