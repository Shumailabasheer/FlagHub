import { Alert, Button, Container } from 'react-bootstrap';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <Container className="py-5">
      <Alert variant="danger" className="text-center shadow">
        <h4>Something went wrong !</h4>
        <p>{message}</p>
        {onRetry && <Button variant="primary" onClick={onRetry}>Try Again</Button>}
      </Alert>
    </Container>
  );
}