import error404Img from '@/assets/images/404-error.png';
import logoDark from '@/assets/images/logo-dark.png';
import logoLight from '@/assets/images/logo-light.png';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Card, Col, Row } from 'react-bootstrap';
const Pages404 = () => {
  useEffect(() => {
    document.body.classList.add('bg-auth', 'vh-100');
    return () => {
      document.body.classList.remove('bg-auth', 'vh-100');
    };
  }, []);
  return <div className="d-flex flex-column h-100 p-3">
      <div className="d-flex flex-column flex-grow-1">
        <Row className="h-100 justify-content-center">
          <Col xxl={7}>
            <Row className="justify-content-center h-100">
              <Col lg={6} className="py-lg-5">
                <Card className="mb-0 p-4 d-flex flex-column justify-content-center">
                  <div className="auth-logo mb-3 text-center">
                    <Link to="/" className="logo-dark">
                      <img src={logoDark} height={24} alt="logo dark" />
                    </Link>
                    <Link to="/" className="logo-light">
                      <img src={logoLight} height={24} alt="logo light" />
                    </Link>
                  </div>
                  <div className="mx-auto text-center">
                    <img src={error404Img} alt='error' className="img-fluid my-3" />
                  </div>
                  <h2 className="fw-bold text-center lh-base">Ooops! The Page You're Looking For Was Not Found</h2>
                  <p className="text-muted text-center mt-1 mb-4">Sorry, we couldn't find the page you were looking for. We suggest that you return to main sections</p>
                  <div className="text-center">
                    <Link to="/" className="btn btn-primary">Back To Home</Link>
                  </div>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>
    </div>;
};
export default Pages404;