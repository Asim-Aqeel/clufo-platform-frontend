import Logo from 'components/common/Logo';
import { PropsWithChildren } from 'react';
import { Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import person from "../assets/img/clufo/person.jpg"

interface AuthSplitLayoutProps {
  logo?: boolean;
  bg: string;
}

const AuthSplitLayout = ({
  logo = true,
  bg,
  children
}: PropsWithChildren<AuthSplitLayoutProps>) => {
  return (
    <Row className="vh-100 g-0">
      <Col lg={1}></Col>
      <Col lg={6}>
        <Row className="flex-center h-100 g-0 px-4 px-sm-0">
          <Col sm={6} lg={7} xl={6}>
            {logo && (
              <div className="">
                <Link
                  to="/"
                  className="d-inline-block text-decoration-none mb-4"
                >
                  <Logo
                    text={false}
                    width={170}
                    className="fw-bolder fs-5 d-inline-block"
                  />
                </Link>
              </div>
            )}
            {children}
          </Col>
        </Row>
      </Col>
      <Col lg={5} className="position-relative d-none d-lg-block">
  {/* Background image */}
  <div
    className="bg-holder w-100 h-100 position-absolute top-0 start-0"
    style={{
      backgroundImage: `url(${bg})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      zIndex: 1
    }}
  />

  {/* Overlay content */}
  <div
    className="position-relative h-100 d-flex flex-column justify-content-center align-items-center text-white px-4"
    style={{ zIndex: 2 }}
  >
    <div className='d-flex flex-column align-items-start '>
   
    <img
      src={person} // replace with correct path or use imported image
      alt="User"
      className="rounded-circle mb-3"
      style={{ width: 80, height: 80, objectFit: 'cover', border: '3px solid white' }}
    />

    
    <div
      className=" rounded pb-2 text-dark mb-3"
      style={{ maxWidth: 320, fontStyle: 'italic'}}
    >
      <span className='text-white' style={{fontSize:"16px", lineHeight:"5px" ,fontFamily:"inherit"}}>
        “Tracking payments and attendance used to be chaos. This platform made everything click.
        Our parents love the automated reminders!”
      </span>
    </div>
    <div className="fw-bold fs-6  " >
      Jane Paul <br />
      <small className="fw-normal text-light">FC Manhunt Club • Germany</small>
    </div>
  </div>
  </div>
</Col>

    </Row>
  );
};

export default AuthSplitLayout;
