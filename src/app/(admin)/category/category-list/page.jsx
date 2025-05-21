import React from 'react';
import Category from './components/Category';
import CategoryList from './components/CategoryList';
import PageTitle from '@/components/PageTitle';
const CategoryListPage = () => {
  return <>
      <PageTitle title="Categories List" subName='Categories' />
      <Category />
      <CategoryList />
    </>;
};
export default CategoryListPage;