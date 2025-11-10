import React from 'react';
import { Typography } from '@mui/material';
import PageContainer from '../../components/common/PageContainer';

function Roles() {
  return (
    <PageContainer title="Roles" subtitle="Manage user roles" onAdd={() => console.log('Add')} addButtonText="Add Role">
      <Typography>Roles list will appear here</Typography>
    </PageContainer>
  );
}

export default Roles;