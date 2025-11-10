import React from 'react';
import { Typography } from '@mui/material';
import PageContainer from '../../components/common/PageContainer';

function VisitTypes() {
  return (
    <PageContainer title="Visit Types" subtitle="Configure visit types and settings" onAdd={() => console.log('Add')} addButtonText="Add Visit Type">
      <Typography>Visit types list will appear here</Typography>
    </PageContainer>
  );
}

export default VisitTypes;