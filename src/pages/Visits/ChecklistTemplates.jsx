import React from 'react';
import { Typography } from '@mui/material';
import PageContainer from '../../components/common/PageContainer';

function ChecklistTemplates() {
  return (
    <PageContainer title="Checklist Templates" subtitle="Manage visit checklist templates" onAdd={() => console.log('Add')} addButtonText="Add Template">
      <Typography>Checklist templates will appear here</Typography>
    </PageContainer>
  );
}

export default ChecklistTemplates;