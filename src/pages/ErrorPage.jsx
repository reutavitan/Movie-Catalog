import { Link } from 'react-router';
    function ErrorPage() {
        return (
            <>
                <p>404 Not Found</p>
                <Link to="/">Go to Home</Link>
            </>
        );
    }
export default ErrorPage;