import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function CountryCard({ country }) {
  return (
    <Link to={`/country/${encodeURIComponent(country.name.common)}`} className="text-decoration-none">
      <Card className="country-card h-100">
        <Card.Img 
          variant="top" 
          src={country.flags.png} 
          alt={`${country.name.common} flag`}
          className="flag-img"
        />
        <Card.Body className="d-flex align-items-center justify-content-center text-center">
          <Card.Title className="fw-semibold fs-5 mb-0">
            {country.name.common}
          </Card.Title>
        </Card.Body>
      </Card>
    </Link>
  );
}