import React from 'react';
import { Col, Row } from 'react-bootstrap';
import CategoryEditCard from './components/CategoryEditCard';
import FileUpload from '@/components/FileUpload';
import AddCategory from './components/AddCategory';
import PageTitle from '@/components/PageTitle';
const CategoryAddPage = () => {
  return <>
      <PageTitle title="Create Category" subName='Category' />
      <Row>
        <CategoryEditCard />
        <Col xl={9} lg={8}>
          <FileUpload title="Add Thumbnail Photo" />
          <AddCategory />
        </Col>
      </Row>
    </>;
};
export default CategoryAddPage;