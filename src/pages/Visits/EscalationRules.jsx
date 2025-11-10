import React from 'react';
import { Typography } from '@mui/material';
import PageContainer from '../../components/common/PageContainer';

function EscalationRules() {
  return (
    <PageContainer title="Escalation Rules" subtitle="Configure alert escalation rules" onAdd={() => console.log('Add')} addButtonText="Add Rule">
      <Typography>Escalation rules will appear here</Typography>
    </PageContainer>
  );
}

export default EscalationRules;