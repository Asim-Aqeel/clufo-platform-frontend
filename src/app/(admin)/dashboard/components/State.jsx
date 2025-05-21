import IconifyIcon from "@/components/wrappers/IconifyIcon";
import ReactApexChart from "react-apexcharts";
import { Card, CardBody, Col, Row } from "react-bootstrap";
import { stateData } from "../data";
const StateCard = ({
  icon,
  iconColor,
  title,
  value,
  series,
  variant
}) => {
  const stateOpts = {
    chart: {
      type: "area",
      height: 45,
      sparkline: {
        enabled: true
      }
    },
    series: [{
      data: series
    }],
    stroke: {
      width: 2,
      curve: "smooth"
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "vertical",
        opacityFrom: 0.4,
        opacityTo: 0.2,
        stops: [50, 100]
      }
    },
    markers: {
      size: 0
    },
    colors: [variant],
    tooltip: {
      fixed: {
        enabled: false
      },
      x: {
        show: false
      },
      y: {
        title: {
          formatter: function (seriesName) {
            return "";
          }
        }
      },
      marker: {
        show: false
      }
    }
  };
  return <Card className="overflow-hidden">
      <CardBody>
        <Row>
          <Col xs={6}>
            <div className="avatar-md bg-primary bg-opacity-10 rounded-circle">
              <div className="avatar-title fs-32">
                <IconifyIcon icon={icon} width={32} height={32} className={`  ${iconColor}`} />
              </div>
            </div>
          </Col>
          <Col xs={6} className="text-end">
            <p className="text-muted mb-0 text-truncate">{title}</p>
            <h3 className="text-dark mt-1 mb-0">{value}</h3>
          </Col>
        </Row>
        <div dir="ltr" className="mt-4">
          <ReactApexChart height={45} className="apex-charts" options={stateOpts} series={stateOpts.series} type="area" />
        </div>
      </CardBody>
    </Card>;
};
const State = () => {
  return <Col xxl={5}>
      <Row>
        {stateData.map((item, idx) => <Col md={6} key={idx}>
              <StateCard {...item} />
            </Col>)}
      </Row>
    </Col>;
};
export default State;