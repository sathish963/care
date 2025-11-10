import React, { useEffect, useState } from 'react';
import { Box, Grid, Card, CardContent, Typography, CircularProgress } from '@mui/material';
import PageContainer from '../../components/common/PageContainer';

function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    // TODO: Fetch summary from /api/sysconfig/summary
    setTimeout(() => {
      setSummary({
        postgres: {
          organizations: 2,
          facilities: 5,
          departments: 12,
          specialties: 15,
          users: 50,
          roles: 8
        },
        mongo: {
          visit_types: 10,
          visit_checklists: 45,
          careplan_mappings: 30,
          escalation_rules: 8,
          vitals_config: 12
        }
      });
      setLoading(false);
    }, 500);
  }, []);

  const StatCard = ({ title, value, color }) => (
    <Card sx={{ height: '100%', boxShadow: 2 }}>
      <CardContent>
        <Typography color="text.secondary" gutterBottom variant="body2">
          {title}
        </Typography>
        <Typography variant="h4" sx={{ color, fontWeight: 600 }}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <PageContainer
      title="SysAdmin Dashboard"
      subtitle="System Configuration Overview"
    >
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Organizations" value={summary?.postgres?.organizations || 0} color="#1976d2" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Facilities" value={summary?.postgres?.facilities || 0} color="#2e7d32" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Users" value={summary?.postgres?.users || 0} color="#ed6c02" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Roles" value={summary?.postgres?.roles || 0} color="#9c27b0" />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Visit Types" value={summary?.mongo?.visit_types || 0} color="#00bcd4" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Checklists" value={summary?.mongo?.visit_checklists || 0} color="#ff5722" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Careplan Mappings" value={summary?.mongo?.careplan_mappings || 0} color="#795548" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Vitals Config" value={summary?.mongo?.vitals_config || 0} color="#e91e63" />
        </Grid>
      </Grid>

      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" gutterBottom>
          Quick Actions
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Use the navigation menu on the left to configure your system.
        </Typography>
      </Box>
    </PageContainer>
  );
}

export default AdminDashboard;