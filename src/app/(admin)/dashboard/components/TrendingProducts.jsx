import React from 'react';
import ReactApexChart from 'react-apexcharts';
import { Card, CardBody, CardHeader, CardTitle, Table } from 'react-bootstrap';
function generateData(count, yrange) {
  var i = 0;
  var series = [];
  while (i < count) {
    var x = (i + 1).toString();
    var y = Math.floor(Math.random() * (yrange.max - yrange.min + 1)) + yrange.min;
    series.push({
      x: x,
      y: y
    });
    i++;
  }
  return series;
}
const TrendingProducts = () => {
  const productOpts = {
    chart: {
      toolbar: {
        show: false
      },
      height: 240,
      type: 'heatmap'
    },
    dataLabels: {
      enabled: false
    },
    colors: ["#0155f4"],
    series: [{
      name: 'iPhone 16',
      data: generateData(10, {
        min: 0,
        max: 90
      })
    }, {
      name: 'iPad Air',
      data: generateData(10, {
        min: 0,
        max: 90
      })
    }, {
      name: 'iMac',
      data: generateData(10, {
        min: 0,
        max: 90
      })
    }, {
      name: 'MacBook Pro',
      data: generateData(10, {
        min: 0,
        max: 90
      })
    }, {
      name: 'Other',
      data: generateData(10, {
        min: 0,
        max: 90
      })
    }],
    xaxis: {
      type: 'category'
    }
  };
  return <Card className="card-height-100">
      <CardHeader className="d-flex align-items-center justify-content-between gap-2">
        <CardTitle as={'h4'} className="flex-grow-1">Trending Products</CardTitle>
        <a href="#" className="btn btn-sm btn-soft-primary">View All</a>
      </CardHeader>
      <CardBody className="pt-0 pb-1">
        <div dir="ltr">
          <ReactApexChart height={240} className="apex-charts" options={productOpts} series={productOpts.series} type="heatmap" />
        </div>
      </CardBody>
      <div className="table-responsive">
        <Table className="table-hover table-sm table-nowrap table-centered m-0">
          <thead className="bg-light bg-opacity-50">
            <tr>
              <th className="text-muted ps-3 py-1 border-0">Page Path</th>
              <th className="text-muted py-1 border-0">Page Views</th>
              <th className="text-muted py-1 border-0">Exit Rate</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="ps-3"><a href="#" className="text-muted">venton/iphone-16.html</a></td>
              <td>465 </td>
              <td><span className="badge badge-soft-success">4.4%</span></td>
            </tr>
            <tr>
              <td className="ps-3"><a href="#" className="text-muted">venton/ipad-pro.html</a></td>
              <td> 426</td>
              <td><span className="badge badge-soft-danger">20.4%</span></td>
            </tr>
            <tr>
              <td className="ps-3"><a href="#" className="text-muted">venton/imac.html</a></td>
              <td>254 </td>
              <td><span className="badge badge-soft-warning">12.25%</span></td>
            </tr>
            <tr>
              <td className="ps-3"><a href="#" className="text-muted">venton/macbook-pro.html</a></td>
              <td> 3369</td>
              <td><span className="badge badge-soft-success">5.2%</span></td>
            </tr>
            <tr>
              <td className="ps-3"><a href="#" className="text-muted">venton/other.html</a></td>
              <td>985 </td>
              <td><span className="badge badge-soft-danger">64.2%</span></td>
            </tr>
          </tbody>
        </Table>
      </div>
    </Card>;
};
export default TrendingProducts;