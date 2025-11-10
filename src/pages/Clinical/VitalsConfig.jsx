import React from 'react';
import { Typography } from '@mui/material';
import PageContainer from '../../components/common/PageContainer';

function VitalsConfig() {
  return (
    <PageContainer title="Vitals Configuration" subtitle="Configure clinical vitals settings and ranges" onAdd={() => console.log('Add')} addButtonText="Add Vital">
      <Typography>Vitals configuration will appear here</Typography>
    </PageContainer>
  );
}

export default VitalsConfig;