import Button from "components/base/Button";
import { useState } from "react";
import { Form, Row, Col, Table, Badge, Dropdown } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faExclamationTriangle,
  faClock,
  faPoundSign,
  faShoppingCart,
  faArrowRight,
  faEye,
  faEllipsisH,
} from '@fortawesome/free-solid-svg-icons';

// Import ECharts component
import ReactECharts from 'echarts-for-react';

// Dummy data for the stat cards and table
const generatedReports = [
  { id: 1, name: "All Inventory Report 2025", generatedDate: "21/05/2024", status: "Completed" },
  { id: 2, name: "Damage Item Report", generatedDate: "22/12/2024", status: "Completed" },
];

const ReportingAndAnalysing = () => {

  // ECharts options for Maintain Cost (Line Chart)
  const maintainCostOption = {
    tooltip: {
      trigger: 'axis',
      formatter: function (params) {
        let result = params[0].name + '<br/>';
        params.forEach(function (item) {
          result += item.marker + ' ' + item.seriesName + ': £' + item.value.toLocaleString('en-US') + '<br/>';
        });
        return result;
      }
    },
    legend: {
      show: false,
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      axisLabel: {
        color: '#6e7b8f' // Darker text for labels
      },
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      splitLine: {
        show: false // Hide x-axis grid lines
      }
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '£{value}k',
        color: '#6e7b8f'
      },
      splitLine: {
        lineStyle: {
          color: '#e2e8f0' // Lighter grid lines
        }
      }
    },
    series: [
      {
        name: 'Cost',
        type: 'line',
        smooth: true,
        symbol: 'none', // Hide points
        lineStyle: {
          color: '#826AF9',
          width: 2,
        },
        areaStyle: {
          opacity: 0.5,
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [{
              offset: 0, color: 'rgba(130, 106, 249, 0.5)' // Color at 0%
            }, {
              offset: 1, color: 'rgba(130, 106, 249, 0)' // Color at 100%
            }]
          }
        },
        data: [30, 35, 25, 40, 32, 28, 38], // Data in thousands for y-axis formatter
      },
      {
        name: 'Estimated',
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: {
          color: '#42B980',
          width: 2,
          type: 'dashed'
        },
        areaStyle: {
          opacity: 0 // No fill for this line
        },
        data: [20, 22, 18, 25, 20, 15, 22], // Data in thousands
      },
    ]
  };

  // ECharts options for Total Item Availability (Bar Chart)
  const totalItemAvailabilityOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter: function (params) {
        let result = params[0].name + '<br/>';
        params.forEach(function (item) {
          result += item.marker + ' ' + item.seriesName + ': £' + item.value.toLocaleString('en-US') + '<br/>';
        });
        return result;
      }
    },
    legend: {
      show: false,
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      axisLabel: {
        color: '#6e7b8f'
      },
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      splitLine: {
        show: false
      }
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '£{value}k',
        color: '#6e7b8f'
      },
      splitLine: {
        lineStyle: {
          color: '#e2e8f0'
        }
      }
    },
    series: [
      {
        name: 'Available',
        type: 'bar',
        stack: 'total', // Stacks bars
        itemStyle: {
          color: '#826AF9' // Primary color
        },
        data: [40, 30, 50, 35, 25, 15, 30], // Data in thousands
        barWidth: '30%' // Adjust bar width
      },
      {
        name: 'In Use',
        type: 'bar',
        stack: 'total', // Stacks bars
        itemStyle: {
          color: '#42B980' // Secondary color
        },
        data: [10, 15, 10, 10, 15, 10, 10], // Data in thousands
        barWidth: '30%'
      },
    ]
  };


  return (
    <div className="mb-9">
      <h2 className="mb-4">Reporting and Analysing</h2>

      {/* Stat Cards */}
      <Row className="g-4 mb-5">
        <Col xs={12} sm={6} lg={3}>
          <div className="bg-white p-4 rounded-3 d-flex align-items-center">
            <div className="icon-box-sm bg-soft-warning p-2 rounded-2 me-3">
              <FontAwesomeIcon icon={faExclamationTriangle} className="text-warning fs-5" />
            </div>
            <div>
              <p className="text-700 fs-8 mb-1">Damage Items</p>
              <h4 className="mb-0">22</h4>
              <a href="#!" className="text-primary text-decoration-underline fs-9">
                Review Now <FontAwesomeIcon icon={faArrowRight} className="ms-1" />
              </a>
            </div>
          </div>
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <div className="bg-white p-4 rounded-3 d-flex align-items-center">
            <div className="icon-box-sm bg-soft-danger p-2 rounded-2 me-3">
              <FontAwesomeIcon icon={faClock} className="text-danger fs-5" />
            </div>
            <div>
              <p className="text-700 fs-8 mb-1">Overdue Assets</p>
              <h4 className="mb-0">284</h4>
              <p className="text-danger fs-9 mb-0">
                <FontAwesomeIcon icon={faArrowRight} rotation={270} className="me-1" /> 2% vs Last Month
              </p>
            </div>
          </div>
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <div className="bg-white p-4 rounded-3 d-flex align-items-center">
            <div className="icon-box-sm bg-soft-info p-2 rounded-2 me-3">
              <FontAwesomeIcon icon={faPoundSign} className="text-info fs-5" />
            </div>
            <div>
              <p className="text-700 fs-8 mb-1">Total Value of Inventory</p>
              <h4 className="mb-0">£92.4K</h4>
              <p className="text-700 fs-9 mb-0">875 Total Inventory Items</p>
            </div>
          </div>
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <div className="bg-white p-4 rounded-3 d-flex align-items-center">
            <div className="icon-box-sm bg-soft-success p-2 rounded-2 me-3">
              <FontAwesomeIcon icon={faShoppingCart} className="text-success fs-5" />
            </div>
            <div>
              <p className="text-700 fs-8 mb-1">Purchase Orders Due</p>
              <h4 className="mb-0">56</h4>
              <a href="#!" className="text-primary text-decoration-underline fs-9">
                View All Orders <FontAwesomeIcon icon={faArrowRight} className="ms-1" />
              </a>
            </div>
          </div>
        </Col>
      </Row>

      {/* Charts Section */}
      <Row className="g-4 mb-5">
        <Col lg={6}>
          <div className="bg-white p-4 rounded-3">
            <h5 className="mb-4">Maintain Cost</h5>
            <ReactECharts
              option={maintainCostOption}
              style={{ height: '300px', width: '100%' }} // Adjust height as needed
            />
          </div>
        </Col>
        <Col lg={6}>
          <div className="bg-white p-4 rounded-3">
            <h5 className="mb-4">Total Item Availability</h5>
            <ReactECharts
              option={totalItemAvailabilityOption}
              style={{ height: '300px', width: '100%' }} // Adjust height as needed
            />
          </div>
        </Col>
      </Row>

      {/* Report Builder Section */}
      <div className="bg-white p-4 rounded-3 mb-5">
        <h5 className="mb-4">Report Builder</h5>
        <Row className="g-3 align-items-end">
          <Col sm={4}>
            <Form.Group controlId="assetType">
              <Form.Select>
                <option value="">Asset Type</option>
                <option value="type1">Type 1</option>
                <option value="type2">Type 2</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col sm={4}>
            <Form.Group controlId="itemStatus">
              <Form.Select>
                <option value="">Item Status</option>
                <option value="status1">Status 1</option>
                <option value="status2">Status 2</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col sm={4}>
            <Form.Group controlId="timePeriod">
              <Form.Select>
                <option value="">Time Period</option>
                <option value="month">Last Month</option>
                <option value="quarter">Last Quarter</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col xs={12} className="d-flex justify-content-end">
            <Button variant="primary" className="px-4 py-2">
              Generate Report
            </Button>
          </Col>
        </Row>
      </div>

      {/* Generated Reports Table */}
      <div className="bg-white p-4 rounded-3">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="mb-0">Generated Reports</h5>
          <Dropdown>
            <Dropdown.Toggle variant="outline-secondary" id="dropdown-basic" className="px-4 py-2">
              All Period
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item href="#/action-1">Today</Dropdown.Item>
              <Dropdown.Item href="#/action-2">Last Week</Dropdown.Item>
              <Dropdown.Item href="#/action-3">Last Month</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>

        <Table responsive hover className="mb-0">
          <thead>
            <tr>
              <th className="border-0">
                <Form.Check type="checkbox" id="selectAllReports" />
              </th>
              <th className="border-0">Report Name</th>
              <th className="border-0">Generated</th>
              <th className="border-0">Status</th>
              <th className="border-0 text-end"></th>
            </tr>
          </thead>
          <tbody>
            {generatedReports.map((report) => (
              <tr key={report.id}>
                <td>
                  <Form.Check type="checkbox" id={`report-${report.id}`} />
                </td>
                <td className="fw-semi-bold">{report.name}</td>
                <td>{report.generatedDate}</td>
                <td>
                  <Badge bg="success-soft" className="text-success">{report.status}</Badge>
                </td>
                <td className="text-end">
                  <Button variant="link" className="p-0 me-2">
                    <FontAwesomeIcon icon={faEye} />
                  </Button>
                  <Button variant="link" className="p-0">
                    <FontAwesomeIcon icon={faEllipsisH} />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
};

export default ReportingAndAnalysing;