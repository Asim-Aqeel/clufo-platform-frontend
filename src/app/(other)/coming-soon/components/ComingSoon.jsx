import comingSoonImg from '@/assets/images/coming-soon.png';
import logoDark from '@/assets/images/logo-dark.png';
import logoLight from '@/assets/images/logo-light.png';
import useCountdown from '@/hooks/useCountdown';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Card, Col, Row } from 'react-bootstrap';
const Timer = () => {
  const {
    days,
    hours,
    minutes,
    seconds
  } = useCountdown();
  return <Row className="text-center my-4">
      <Col className="border-end">
        <h3 id="days" className="fw-bold fs-35">{days}</h3>
        <p className="text-uppercase fw-semibold mb-0">Days</p>
      </Col>
      <Col className="border-end">
        <h3 id="hours" className="fw-bold fs-35">{hours}</h3>
        <p className="text-uppercase fw-semibold mb-0">Hours</p>
      </Col>
      <Col className="border-end">
        <h3 id="minutes" className="fw-bold fs-35">{minutes}</h3>
        <p className="text-uppercase fw-semibold mb-0">Minutes</p>
      </Col>
      <Col>
        <h3 id="seconds" className="fw-bold fs-35">{seconds}</h3>
        <p className="text-uppercase fw-semibold mb-0">Seconds</p>
      </Col>
    </Row>;
};
const ComingSoon = () => {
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
                    <img src={comingSoonImg} alt='comingSoonImg' className="h-auto my-3" style={{
                    maxWidth: '80%'
                  }} />
                  </div>
                  <Timer />
                  <p className="text-muted text-center mt-1 mb-4">Exciting news is on the horizon!
                    We're
                    thrilled to announce that something incredible is coming your way very
                    soon. Our
                    team has been hard at work behind the scenes, crafting something special
                    just
                    for you.</p>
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
export default ComingSoon;