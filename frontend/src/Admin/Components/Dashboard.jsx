import React from 'react';
import Achievment from './Achievment';
import MonthlyOverView from './MonthlyOverView';
import OrderTableView from '../View/OrderTableView';
import ProductsTableView from '../View/ProductTableView';

const AdminDashboard = () => {
  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* First Row */}
      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 300px', minWidth: '300px', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', padding: '1rem', background: '#fff' }}>
          <Achievment />
        </div>
        <div style={{ flex: '2 1 500px', minWidth: '500px', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', padding: '1rem', background: '#fff' }}>
          <MonthlyOverView />
        </div>
      </div>

      {/* Second Row */}
      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 50%', minWidth: '300px', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', padding: '1rem', background: '#fff' }}>
          <h3 style={{ marginBottom: '1rem' }}>Orders</h3>
          <OrderTableView />
        </div>
        <div style={{ flex: '1 1 50%', minWidth: '300px', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', padding: '1rem', background: '#fff' }}>
          <h3 style={{ marginBottom: '1rem' }}>Products</h3>
          <ProductsTableView />
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
