import React from 'react';
import { Typography } from '@mui/material';
import PageContainer from '../../components/common/PageContainer';

function AuditLogs() {
  return (
    <PageContainer title="Audit Logs" subtitle="View system activity and compliance logs">
      <Typography>Audit logs will appear here</Typography>
    </PageContainer>
  );
}

export default AuditLogs;