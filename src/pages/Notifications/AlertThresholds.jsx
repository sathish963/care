import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Chip,
  MenuItem,
  Grid,
  Alert,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  CircularProgress,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import PageContainer from '../../components/common/PageContainer';
import { apiService } from '../../services/api';

function AlertThresholds() {
  const [thresholds, setThresholds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const [formData, setFormData] = useState({
    alert_type: '',
    name: '',
    description: '',
    threshold_value: 0,
    comparison_operator: '>',
    unit: '',
    severity: 'MEDIUM',
    escalation_delay_minutes: 30,
    is_active: 1,
  });

  useEffect(() => {
    fetchThresholds();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageSize, searchTerm, severityFilter]);

  const fetchThresholds = async () => {
    setLoading(true);
    try {
      const response = await apiService.getAlertThresholds({
        page: page + 1,
        page_size: pageSize,
        search: searchTerm || undefined,
        severity: severityFilter || undefined,
      });

      if (response.success) {
        setThresholds(response.data.items);
        setTotalRows(response.data.total);
      } else {
        showSnackbar(response.message || 'Failed to fetch thresholds', 'error');
      }
    } catch (error) {
      showSnackbar('Error fetching thresholds', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditMode(false);
    setCurrentItem(null);
    setFormData({
      alert_type: '',
      name: '',
      description: '',
      threshold_value: 0,
      comparison_operator: '>',
      unit: '',
      severity: 'MEDIUM',
      escalation_delay_minutes: 30,
      is_active: 1,
    });
    setOpenDialog(true);
  };

  const handleEdit = (item) => {
    setEditMode(true);
    setCurrentItem(item);
    setFormData({
      alert_type: item.alert_type,
      name: item.name,
      description: item.description || '',
      threshold_value: item.threshold_value,
      comparison_operator: item.comparison_operator,
      unit: item.unit || '',
      severity: item.severity,
      escalation_delay_minutes: item.escalation_delay_minutes || 30,
      is_active: item.is_active,
    });
    setOpenDialog(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this alert threshold?')) {
      const response = await apiService.deleteAlertThreshold(id);
      if (response.success) {
        showSnackbar('Alert threshold deleted successfully', 'success');
        fetchThresholds();
      } else {
        showSnackbar(response.message || 'Failed to delete threshold', 'error');
      }
    }
  };

  const handleSubmit = async () => {
    if (!formData.alert_type || !formData.name || formData.threshold_value === '') {
      showSnackbar('Please fill in all required fields', 'error');
      return;
    }

    try {
      let response;
      if (editMode) {
        response = await apiService.updateAlertThreshold(currentItem.id, formData);
      } else {
        response = await apiService.createAlertThreshold(formData);
      }

      if (response.success) {
        showSnackbar(`Alert threshold ${editMode ? 'updated' : 'created'} successfully`, 'success');
        setOpenDialog(false);
        fetchThresholds();
      } else {
        showSnackbar(response.message || 'Operation failed', 'error');
      }
    } catch (error) {
      showSnackbar('Error saving threshold', 'error');
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'CRITICAL':
        return 'error';
      case 'HIGH':
        return 'warning';
      case 'MEDIUM':
        return 'info';
      case 'LOW':
        return 'default';
      default:
        return 'default';
    }
  };

  return (
    <PageContainer
      title="Alert Thresholds"
      subtitle="Manage clinical vitals and system event thresholds"
      onAdd={handleAdd}
      addButtonText="Add Threshold"
    >
      <Box sx={{ mb: 3, display: 'flex', gap: 2 }}>
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search thresholds"
          sx={{ width: 300 }}
        />
        <TextField
          select
          label="Severity"
          variant="outlined"
          size="small"
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
          sx={{ width: 150 }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="LOW">Low</MenuItem>
          <MenuItem value="MEDIUM">Medium</MenuItem>
          <MenuItem value="HIGH">High</MenuItem>
          <MenuItem value="CRITICAL">Critical</MenuItem>
        </TextField>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Alert Type</strong></TableCell>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Threshold</strong></TableCell>
              <TableCell><strong>Operator</strong></TableCell>
              <TableCell><strong>Unit</strong></TableCell>
              <TableCell><strong>Severity</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : thresholds.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No alert thresholds found
                </TableCell>
              </TableRow>
            ) : (
              thresholds.map((threshold) => (
                <TableRow key={threshold.id}>
                  <TableCell>{threshold.alert_type}</TableCell>
                  <TableCell>{threshold.name}</TableCell>
                  <TableCell>{threshold.threshold_value}</TableCell>
                  <TableCell>{threshold.comparison_operator}</TableCell>
                  <TableCell>{threshold.unit || '-'}</TableCell>
                  <TableCell>
                    <Chip
                      label={threshold.severity}
                      color={getSeverityColor(threshold.severity)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={threshold.is_active === 1 ? 'Active' : 'Inactive'}
                      color={threshold.is_active === 1 ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton size="small" onClick={() => handleEdit(threshold)} color="primary">
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" onClick={() => handleDelete(threshold.id)} color="error">
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        <TablePagination
          component="div"
          count={totalRows}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={pageSize}
          onRowsPerPageChange={(e) => {
            setPageSize(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[10, 25, 50, 100]}
        />
      </TableContainer>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>{editMode ? 'Edit Alert Threshold' : 'Add Alert Threshold'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Alert Type"
                value={formData.alert_type}
                onChange={(e) => setFormData({ ...formData, alert_type: e.target.value.toUpperCase() })}
                required
                placeholder="SPO2_LOW, HR_HIGH"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Severity"
                value={formData.severity}
                onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                required
              >
                <MenuItem value="LOW">Low</MenuItem>
                <MenuItem value="MEDIUM">Medium</MenuItem>
                <MenuItem value="HIGH">High</MenuItem>
                <MenuItem value="CRITICAL">Critical</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Alert Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={2}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                type="number"
                label="Threshold Value"
                value={formData.threshold_value}
                onChange={(e) => setFormData({ ...formData, threshold_value: parseFloat(e.target.value) })}
                required
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                select
                fullWidth
                label="Operator"
                value={formData.comparison_operator}
                onChange={(e) => setFormData({ ...formData, comparison_operator: e.target.value })}
                required
              >
                <MenuItem value="<">Less Than (&lt;)</MenuItem>
                <MenuItem value=">">Greater Than (&gt;)</MenuItem>
                <MenuItem value="<=">Less or Equal (&lt;=)</MenuItem>
                <MenuItem value=">=">Greater or Equal (&gt;=)</MenuItem>
                <MenuItem value="!=">Not Equal (!=)</MenuItem>
                <MenuItem value="==">Equal (==)</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Unit"
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                placeholder="%, bpm, mmHg"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                type="number"
                label="Escalation Delay (minutes)"
                value={formData.escalation_delay_minutes}
                onChange={(e) => setFormData({ ...formData, escalation_delay_minutes: parseInt(e.target.value) })}
                helperText="Minutes before escalating if not acknowledged"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                select
                fullWidth
                label="Status"
                value={formData.is_active}
                onChange={(e) => setFormData({ ...formData, is_active: parseInt(e.target.value) })}
              >
                <MenuItem value={1}>Active</MenuItem>
                <MenuItem value={0}>Inactive</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained" color="primary">
            {editMode ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </PageContainer>
  );
}

export default AlertThresholds;