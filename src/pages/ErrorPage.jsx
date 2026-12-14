import { Link } from 'react-router-dom';
    function ErrorPage() {
        return (
            <>
                <p>404 Not Found</p>
                <Link to="/">Go to Home</Link>
            </>
        );
    }
export default ErrorPage;