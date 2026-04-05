import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, ListGroup } from 'react-bootstrap';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function CountryDetailPage() {
  const { name } = useParams();
  const navigate = useNavigate();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fullText=true&fields=name,flags,capital,region,subregion,population,languages,currencies,area,timezones,borders`)
      .then(res => {
        if (!res.ok) throw new Error('Country not found');
        return res.json();
      })
      .then(data => {
        setCountry(data[0]);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [name]);

  if (loading) return <LoadingSpinner />;
  if (error || !country) {
    return <ErrorMessage message={`Could not find country: ${name}`} onRetry={() => navigate('/')} />;
  }

  return (
    <Container className="py-5">
      <Row className="g-5">
        <Col lg={5}>
          <Card className="border-0 shadow-lg">
            <Card.Img 
              variant="top" 
              src={country.flags.png} 
              className="detail-flag p-4" 
              style={{ background: '#fff' }}
            />
            <Card.Body className="text-center text-secondary">
              <h1 className="display-5 fw-bold">{country.name.common}</h1>
              <p className="text-muted fs-4">{country.name.official}</p>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={7}>
          <Card className="h-100 shadow-lg border-0">
            <Card.Body>
              <h2 className="mb-4 text-secondary">Country Information</h2>
              <ListGroup variant="flush">
                <ListGroup.Item className="d-flex justify-content-between py-3">
                  <strong>Capital</strong>
                  <span>{country.capital ? country.capital[0] : '—'}</span>
                </ListGroup.Item>
                <ListGroup.Item className="d-flex justify-content-between py-3">
                  <strong>Population</strong>
                  <span>{country.population.toLocaleString()}</span>
                </ListGroup.Item>
                <ListGroup.Item className="d-flex justify-content-between py-3">
                  <strong>Region</strong>
                  <span>{country.region}</span>
                </ListGroup.Item>
                <ListGroup.Item className="d-flex justify-content-between py-3">
                  <strong>Subregion</strong>
                  <span>{country.subregion || '—'}</span>
                </ListGroup.Item>
                <ListGroup.Item className="d-flex justify-content-between py-3">
                  <strong>Languages</strong>
                  <span>{country.languages ? Object.values(country.languages).join(', ') : '—'}</span>
                </ListGroup.Item>
                <ListGroup.Item className="d-flex justify-content-between py-3">
                  <strong>Currencies</strong>
                  <span>
                    {country.currencies 
                      ? Object.values(country.currencies).map(c => `${c.name} ${c.symbol ? `(${c.symbol})` : ''}`).join(', ')
                      : '—'}
                  </span>
                </ListGroup.Item>
                <ListGroup.Item className="d-flex justify-content-between py-3">
                  <strong>Area</strong>
                  <span>{country.area ? `${country.area.toLocaleString()} km²` : '—'}</span>
                </ListGroup.Item>
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}