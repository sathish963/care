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
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import PageContainer from '../../components/common/PageContainer';
import { apiService } from '../../services/api';

function EvvSettings() {
  const [evvSettings, setEvvSettings] = useState([]);
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [openDialog, setOpenDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const [formData, setFormData] = useState({
    facility_id: '',
    checkin_radius_meters: 100,
    grace_period_minutes: 15,
    require_geofence: 1,
    auto_checkout_enabled: 0,
    alert_on_early_checkin: 1,
    alert_on_late_checkin: 1,
    alert_on_missed_checkout: 1,
    photo_required: 0,
    signature_required: 1,
    is_active: 1,
  });

  useEffect(() => {
    fetchFacilities();
  }, []);

  useEffect(() => {
    fetchEvvSettings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageSize]);

  const fetchFacilities = async () => {
    const response = await apiService.getFacilities({ page: 1, page_size: 100 });
    if (response.success) {
      setFacilities(response.data.items);
    }
  };

  const fetchEvvSettings = async () => {
    setLoading(true);
    try {
      const response = await apiService.getEVVSettings({
        page: page + 1,
        page_size: pageSize,
      });

      if (response.success) {
        setEvvSettings(response.data.items);
        setTotalRows(response.data.total);
      } else {
        showSnackbar(response.message || 'Failed to fetch EVV settings', 'error');
      }
    } catch (error) {
      showSnackbar('Error fetching EVV settings', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditMode(false);
    setCurrentItem(null);
    setFormData({
      facility_id: '',
      checkin_radius_meters: 100,
      grace_period_minutes: 15,
      require_geofence: 1,
      auto_checkout_enabled: 0,
      alert_on_early_checkin: 1,
      alert_on_late_checkin: 1,
      alert_on_missed_checkout: 1,
      photo_required: 0,
      signature_required: 1,
      is_active: 1,
    });
    setOpenDialog(true);
  };

  const handleEdit = (item) => {
    setEditMode(true);
    setCurrentItem(item);
    setFormData({
      facility_id: item.facility_id,
      checkin_radius_meters: item.checkin_radius_meters,
      grace_period_minutes: item.grace_period_minutes,
      require_geofence: item.require_geofence,
      auto_checkout_enabled: item.auto_checkout_enabled,
      alert_on_early_checkin: item.alert_on_early_checkin,
      alert_on_late_checkin: item.alert_on_late_checkin,
      alert_on_missed_checkout: item.alert_on_missed_checkout,
      photo_required: item.photo_required,
      signature_required: item.signature_required,
      is_active: item.is_active,
    });
    setOpenDialog(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete these EVV settings?')) {
      const response = await apiService.deleteEVVSettings(id);
      if (response.success) {
        showSnackbar('EVV settings deleted successfully', 'success');
        fetchEvvSettings();
      } else {
        showSnackbar(response.message || 'Failed to delete EVV settings', 'error');
      }
    }
  };

  const handleSubmit = async () => {
    if (!formData.facility_id) {
      showSnackbar('Please select a facility', 'error');
      return;
    }

    try {
      let response;
      if (editMode) {
        response = await apiService.updateEVVSettings(currentItem.id, formData);
      } else {
        response = await apiService.createEVVSettings(formData);
      }

      if (response.success) {
        showSnackbar(`EVV settings ${editMode ? 'updated' : 'created'} successfully`, 'success');
        setOpenDialog(false);
        fetchEvvSettings();
      } else {
        showSnackbar(response.message || 'Operation failed', 'error');
      }
    } catch (error) {
      showSnackbar('Error saving EVV settings', 'error');
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const getFacilityName = (facilityId) => {
    const facility = facilities.find((f) => f.id === facilityId);
    return facility ? facility.name : `Facility ${facilityId}`;
  };

  return (
    <PageContainer
      title="EVV Settings"
      subtitle="Electronic Visit Verification configuration"
      onAdd={handleAdd}
      addButtonText="Add EVV Setting"
    >
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>ID</strong></TableCell>
              <TableCell><strong>Facility</strong></TableCell>
              <TableCell><strong>Check-in Radius (m)</strong></TableCell>
              <TableCell><strong>Grace Period (min)</strong></TableCell>
              <TableCell><strong>Geofence Required</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : evvSettings.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No EVV settings found
                </TableCell>
              </TableRow>
            ) : (
              evvSettings.map((setting) => (
                <TableRow key={setting.id}>
                  <TableCell>{setting.id}</TableCell>
                  <TableCell>{getFacilityName(setting.facility_id)}</TableCell>
                  <TableCell>{setting.checkin_radius_meters}</TableCell>
                  <TableCell>{setting.grace_period_minutes}</TableCell>
                  <TableCell>
                    <Chip
                      label={setting.require_geofence === 1 ? 'Yes' : 'No'}
                      color={setting.require_geofence === 1 ? 'primary' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={setting.is_active === 1 ? 'Active' : 'Inactive'}
                      color={setting.is_active === 1 ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton size="small" onClick={() => handleEdit(setting)} color="primary">
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" onClick={() => handleDelete(setting.id)} color="error">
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
        <DialogTitle>{editMode ? 'Edit EVV Settings' : 'Add EVV Settings'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                select
                fullWidth
                label="Facility"
                value={formData.facility_id}
                onChange={(e) => setFormData({ ...formData, facility_id: e.target.value })}
                required
                disabled={editMode}
              >
                {facilities.map((facility) => (
                  <MenuItem key={facility.id} value={facility.id}>
                    {facility.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Check-in Radius (meters)"
                value={formData.checkin_radius_meters}
                onChange={(e) => setFormData({ ...formData, checkin_radius_meters: parseInt(e.target.value) })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Grace Period (minutes)"
                value={formData.grace_period_minutes}
                onChange={(e) => setFormData({ ...formData, grace_period_minutes: parseInt(e.target.value) })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.require_geofence === 1}
                    onChange={(e) => setFormData({ ...formData, require_geofence: e.target.checked ? 1 : 0 })}
                  />
                }
                label="Require Geofence"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.auto_checkout_enabled === 1}
                    onChange={(e) => setFormData({ ...formData, auto_checkout_enabled: e.target.checked ? 1 : 0 })}
                  />
                }
                label="Auto Checkout"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.alert_on_early_checkin === 1}
                    onChange={(e) => setFormData({ ...formData, alert_on_early_checkin: e.target.checked ? 1 : 0 })}
                  />
                }
                label="Alert on Early Check-in"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.alert_on_late_checkin === 1}
                    onChange={(e) => setFormData({ ...formData, alert_on_late_checkin: e.target.checked ? 1 : 0 })}
                  />
                }
                label="Alert on Late Check-in"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.alert_on_missed_checkout === 1}
                    onChange={(e) => setFormData({ ...formData, alert_on_missed_checkout: e.target.checked ? 1 : 0 })}
                  />
                }
                label="Alert on Missed Checkout"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.photo_required === 1}
                    onChange={(e) => setFormData({ ...formData, photo_required: e.target.checked ? 1 : 0 })}
                  />
                }
                label="Photo Required"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.signature_required === 1}
                    onChange={(e) => setFormData({ ...formData, signature_required: e.target.checked ? 1 : 0 })}
                  />
                }
                label="Signature Required"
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

export default EvvSettings;