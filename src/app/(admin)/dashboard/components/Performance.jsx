import React from 'react';
import ReactApexChart from 'react-apexcharts';
import { Card, CardBody, CardHeader, CardTitle, Col, Row } from 'react-bootstrap';
const Performance = () => {
  const performanceOpts = {
    series: [{
      name: "Page Views",
      type: "bar",
      data: [34, 65, 46, 68, 49, 61, 42, 44, 78, 52, 63, 67]
    }, {
      name: "Clicks",
      type: "bar",
      data: [8, 12, 7, 17, 21, 11, 5, 9, 7, 29, 12, 35]
    }, {
      name: 'Social Media',
      type: 'line',
      data: [23, 42, 35, 27, 43, 22, 17, 31, 22, 22, 12, 16]
    }],
    chart: {
      height: 320,
      type: "line",
      toolbar: {
        show: false
      }
    },
    stroke: {
      dashArray: [0, 0, 5],
      width: [0, 0, 2],
      curve: 'smooth'
    },
    fill: {
      opacity: [1, 1],
      type: ['solid', 'solid'],
      gradient: {
        type: "vertical",
        inverseColors: false,
        opacityFrom: 0.5,
        opacityTo: 0,
        stops: [0, 90]
      }
    },
    markers: {
      size: [0, 0, 5],
      strokeWidth: 2,
      hover: {
        size: 4
      }
    },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      axisTicks: {
        show: false
      },
      axisBorder: {
        show: false
      }
    },
    yaxis: {
      min: 0,
      axisBorder: {
        show: false
      }
    },
    grid: {
      show: true,
      strokeDashArray: 3,
      xaxis: {
        lines: {
          show: false
        }
      },
      yaxis: {
        lines: {
          show: true
        }
      },
      padding: {
        top: 0,
        right: -2,
        bottom: 0,
        left: 10
      }
    },
    legend: {
      show: true,
      horizontalAlign: "center",
      offsetX: 0,
      offsetY: 5,
      markers: {
        size: 9
      },
      itemMargin: {
        horizontal: 10,
        vertical: 0
      }
    },
    plotOptions: {
      bar: {
        columnWidth: "35%",
        barHeight: "80%",
        borderRadius: 5
      }
    },
    colors: ["#01b3e6", "#04cb47", "#f6bc01"],
    tooltip: {
      shared: true,
      y: [{
        formatter: function (y) {
          if (typeof y !== "undefined") {
            return y.toFixed(1) + "k";
          }
          return y;
        }
      }, {
        formatter: function (y) {
          if (typeof y !== "undefined") {
            return y.toFixed(1) + "k";
          }
          return y;
        }
      }]
    }
  };
  return <Card>
      <CardHeader className="d-flex align-items-center justify-content-between gap-2">
        <CardTitle as={'h4'}>Product Performance</CardTitle>
        <div>
          <button type="button" className="btn btn-sm btn-outline-light">ALL</button>&nbsp;
          <button type="button" className="btn btn-sm btn-outline-light">1M</button>&nbsp;
          <button type="button" className="btn btn-sm btn-outline-light">6M</button>&nbsp;
          <button type="button" className="btn btn-sm btn-outline-light active">1Y</button>
        </div>
      </CardHeader>
      <CardBody>
        <Row className="text-center">
          <Col md={3} xs={6}>
            <div className="bg-soft-light">
              <p className="text-muted pt-3 mb-1">Total Sales</p>
              <h4 className="pb-3">
                <span>$50.4k</span>
              </h4>
            </div>
          </Col>
          <Col md={3} xs={6}>
            <div className="bg-soft-light">
              <p className="text-muted pt-3 mb-1">Total Refunds</p>
              <h4 className="pb-3">
                <span>$3.2k</span>
              </h4>
            </div>
          </Col>
          <Col md={3} xs={6}>
            <div className="bg-soft-light">
              <p className="text-muted pt-3 mb-1">Total Orders</p>
              <h4 className="pb-3">
                <span>1,200</span>
              </h4>
            </div>
          </Col>
          <Col md={3} xs={6}>
            <div className="bg-soft-light">
              <p className="text-muted pt-3 mb-1">Net Profit</p>
              <h4 className="pb-3">
                <span>$15.7k</span>
              </h4>
            </div>
          </Col>
        </Row>
        <div dir="ltr">
          <ReactApexChart height={320} className="apex-charts" options={performanceOpts} series={performanceOpts.series} type="line" />
        </div>
      </CardBody>
    </Card>;
};
export default Performance;