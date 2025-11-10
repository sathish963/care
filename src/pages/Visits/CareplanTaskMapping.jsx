import React from 'react';
import { Typography } from '@mui/material';
import PageContainer from '../../components/common/PageContainer';

function CareplanTaskMapping() {
  return (
    <PageContainer title="CarePlan Task Mapping" subtitle="Map care plan goals to visit tasks" onAdd={() => console.log('Add')} addButtonText="Add Mapping">
      <Typography>CarePlan task mappings will appear here</Typography>
    </PageContainer>
  );
}

export default CareplanTaskMapping;