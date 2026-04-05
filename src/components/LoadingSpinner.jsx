import { Spinner, Container } from 'react-bootstrap';

export default function LoadingSpinner() {
  return (
    <Container className="text-center py-5">
      <Spinner animation="border" variant="primary" size="lg" />
      <h4 className="mt-4 text-info">Loading beautiful flags from the world...</h4>
    </Container>
  );
}