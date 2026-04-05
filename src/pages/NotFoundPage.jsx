import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Container className="text-center py-5">
      <div style={{ fontSize: '6rem', marginBottom: '20px' }}>
        <img src="https://cdn.dribbble.com/userupload/24450589/file/original-7a69eb5b87401ce59325c3291535aebc.gif" alt="page not found" />
      </div>
      <h2 className="mb-4 text-warning">Oops! Page Not Found</h2>
    </Container>
  );
}