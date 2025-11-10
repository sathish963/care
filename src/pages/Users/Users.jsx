import React from 'react';
import { Typography } from '@mui/material';
import PageContainer from '../../components/common/PageContainer';

function Users() {
  return (
    <PageContainer title="Users" subtitle="Manage system users" onAdd={() => console.log('Add')} addButtonText="Add User">
      <Typography>Users list will appear here</Typography>
    </PageContainer>
  );
}

export default Users;