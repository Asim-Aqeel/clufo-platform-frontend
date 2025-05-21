import IconifyIcon from '@/components/wrappers/IconifyIcon';
import React from 'react';
import ReactApexChart from 'react-apexcharts';
import { Card, CardBody, CardTitle } from 'react-bootstrap';
const Conversions = () => {
  const conversionsOpts = {
    chart: {
      height: 282,
      type: 'radialBar'
    },
    plotOptions: {
      radialBar: {
        startAngle: -135,
        endAngle: 135,
        dataLabels: {
          name: {
            fontSize: '14px',
            color: "undefined",
            offsetY: 100
          },
          value: {
            offsetY: 55,
            fontSize: '20px',
            color: undefined,
            formatter: function (val) {
              return val + "%";
            }
          }
        },
        track: {
          background: "rgba(170,184,197, 0.2)",
          margin: 0
        }
      }
    },
    fill: {
      gradient: {
        shade: 'dark',
        shadeIntensity: 0.2,
        inverseColors: false,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 50, 65, 91]
      }
    },
    stroke: {
      dashArray: 4
    },
    colors: ["#04cb47"],
    series: [65.2],
    labels: ['Returning Customer'],
    responsive: [{
      breakpoint: 380,
      options: {
        chart: {
          height: 180
        }
      }
    }],
    grid: {
      padding: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }
    }
  };
  return <Card>
      <div className="d-flex card-header align-items-center justify-content-between">
        <CardTitle as={'h4'}>
          Conversions
        </CardTitle>
        <a href="#!" className="btn btn-sm btn-soft-primary">
          <IconifyIcon icon='bx:refresh' className="me-1" />Refresh
        </a>
      </div>
      <CardBody>
        <div className="alert alert-info mb-0" role="alert">
          We regret to inform you that our server is currently experiencing technical difficulties.
        </div>
        <ReactApexChart height={282} className="apex-charts mt-n2" options={conversionsOpts} series={conversionsOpts.series} type="radialBar" />
      </CardBody>
    </Card>;
};
export default Conversions;