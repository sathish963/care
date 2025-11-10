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

function ServiceZones() {
  const [serviceZones, setServiceZones] = useState([]);
  const [specialties, setSpecialties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const [formData, setFormData] = useState({
    specialty_id: '',
    name: '',
    description: '',
    zip_codes: '',
    is_active: 1,
  });

  useEffect(() => {
    fetchSpecialties();
  }, []);

  useEffect(() => {
    fetchServiceZones();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageSize, searchTerm]);

  const fetchSpecialties = async () => {
    const response = await apiService.getSpecialties({ page: 1, page_size: 100 });
    if (response.success) {
      setSpecialties(response.data.items);
    }
  };

  const fetchServiceZones = async () => {
    setLoading(true);
    try {
      const response = await apiService.getServiceZones({
        page: page + 1,
        page_size: pageSize,
        search: searchTerm || undefined,
      });

      if (response.success) {
        setServiceZones(response.data.items);
        setTotalRows(response.data.total);
      } else {
        showSnackbar(response.message || 'Failed to fetch service zones', 'error');
      }
    } catch (error) {
      showSnackbar('Error fetching service zones', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditMode(false);
    setCurrentItem(null);
    setFormData({
      specialty_id: '',
      name: '',
      description: '',
      zip_codes: '',
      is_active: 1,
    });
    setOpenDialog(true);
  };

  const handleEdit = (item) => {
    setEditMode(true);
    setCurrentItem(item);
    setFormData({
      specialty_id: item.specialty_id,
      name: item.name,
      description: item.description || '',
      zip_codes: item.zip_codes ? item.zip_codes.join(', ') : '',
      is_active: item.is_active,
    });
    setOpenDialog(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this service zone?')) {
      const response = await apiService.deleteServiceZone(id);
      if (response.success) {
        showSnackbar('Service zone deleted successfully', 'success');
        fetchServiceZones();
      } else {
        showSnackbar(response.message || 'Failed to delete service zone', 'error');
      }
    }
  };

  const handleSubmit = async () => {
    if (!formData.specialty_id || !formData.name) {
      showSnackbar('Please fill in required fields', 'error');
      return;
    }

    try {
      const submitData = {
        ...formData,
        zip_codes: formData.zip_codes
          ? formData.zip_codes.split(',').map((z) => z.trim()).filter(Boolean)
          : null,
      };

      let response;
      if (editMode) {
        response = await apiService.updateServiceZone(currentItem.id, submitData);
      } else {
        response = await apiService.createServiceZone(submitData);
      }

      if (response.success) {
        showSnackbar(`Service zone ${editMode ? 'updated' : 'created'} successfully`, 'success');
        setOpenDialog(false);
        fetchServiceZones();
      } else {
        showSnackbar(response.message || 'Operation failed', 'error');
      }
    } catch (error) {
      showSnackbar('Error saving service zone', 'error');
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <PageContainer
      title="Service Zones"
      subtitle="Manage geographic service zones for specialties"
      onAdd={handleAdd}
      addButtonText="Add Service Zone"
    >
      <Box sx={{ mb: 3 }}>
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search service zones"
          sx={{ width: 300 }}
        />
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>ID</strong></TableCell>
              <TableCell><strong>Zone Name</strong></TableCell>
              <TableCell><strong>Zip Codes</strong></TableCell>
              <TableCell><strong>Description</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : serviceZones.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No service zones found
                </TableCell>
              </TableRow>
            ) : (
              serviceZones.map((zone) => (
                <TableRow key={zone.id}>
                  <TableCell>{zone.id}</TableCell>
                  <TableCell>{zone.name}</TableCell>
                  <TableCell>{zone.zip_codes ? zone.zip_codes.join(', ') : '-'}</TableCell>
                  <TableCell>{zone.description || '-'}</TableCell>
                  <TableCell>
                    <Chip
                      label={zone.is_active === 1 ? 'Active' : 'Inactive'}
                      color={zone.is_active === 1 ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton size="small" onClick={() => handleEdit(zone)} color="primary">
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" onClick={() => handleDelete(zone.id)} color="error">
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
        <DialogTitle>{editMode ? 'Edit Service Zone' : 'Add Service Zone'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                select
                fullWidth
                label="Specialty"
                value={formData.specialty_id}
                onChange={(e) => setFormData({ ...formData, specialty_id: e.target.value })}
                required
              >
                {specialties.map((specialty) => (
                  <MenuItem key={specialty.id} value={specialty.id}>
                    {specialty.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Service Zone Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Zip Codes"
                value={formData.zip_codes}
                onChange={(e) => setFormData({ ...formData, zip_codes: e.target.value })}
                placeholder="Enter zip codes separated by commas (e.g., 33601, 33602)"
                helperText="Comma-separated list of zip codes"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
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

export default ServiceZones;