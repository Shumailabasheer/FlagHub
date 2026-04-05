import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Pagination } from 'react-bootstrap';
import CountryCard from '../components/CountryCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const ITEMS_PER_PAGE = 20;

export default function HomePage() {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all?fields=name,flags,capital,region,subregion,population,languages,currencies,area,cca3')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP Error! Status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        console.log('Successfully fetched', data.length, 'countries');
        setCountries(data);
        setFilteredCountries(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Fetch Error:', err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Search Filter
  useEffect(() => {
    const filtered = countries.filter(country =>
      country.name.common.toLowerCase().includes(searchTerm.toLowerCase().trim())
    );
    setFilteredCountries(filtered);
    setCurrentPage(1);
  }, [searchTerm, countries]);

  const totalPages = Math.ceil(filteredCountries.length / ITEMS_PER_PAGE);
  const indexOfLast = currentPage * ITEMS_PER_PAGE;
  const indexOfFirst = indexOfLast - ITEMS_PER_PAGE;
  const currentCountries = filteredCountries.slice(indexOfFirst, indexOfLast);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;

  return (
    <Container className="py-5">
      <h1 className="text-center text-secondary display-4 fw-bold mb-2">Discover Every Country</h1>
      <Form className="mx-auto mb-5" style={{ maxWidth: '520px' }}>
        <Form.Control
          type="text"
          placeholder="🔎 Search by country name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input shadow-sm"
          size="lg"
        />
      </Form>

      <Row className="g-4">
        {currentCountries.length === 0 ? (
          <Col xs={12} className="text-center py-5">
            <h3 className="text-muted">
              {searchTerm ? `No country found for "${searchTerm}"` : "No countries found in the world !"}
            </h3>
          </Col>
        ) : (
          currentCountries.map((country) => (
            <Col key={country.cca3} xs={6} sm={4} md={3} lg={2} xl={2}>
              <CountryCard country={country} />
            </Col>
          ))
        )}
      </Row>

      {/* {totalPages > 1 && (
        <Pagination className="justify-content-center mt-5">
          <Pagination.Prev 
            onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
          />
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <Pagination.Item
              key={page}
              active={page === currentPage}
              onClick={() => handlePageChange(page)}
            >
              {page}
            </Pagination.Item>
          ))}
          <Pagination.Next 
            onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
          />
        </Pagination>
      )} */}
    </Container>
  );
}