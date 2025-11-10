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

function Specialties() {
  const [specialties, setSpecialties] = useState([]);
  const [departments, setDepartments] = useState([]);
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
    department_id: '',
    name: '',
    description: '',
    taxonomy_code: '',
    is_active: 1,
  });

  useEffect(() => {
    fetchDepartments();
  }, []);

  useEffect(() => {
    fetchSpecialties();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageSize, searchTerm]);

  const fetchDepartments = async () => {
    const response = await apiService.getDepartments({ page: 1, page_size: 100 });
    if (response.success) {
      setDepartments(response.data.items);
    }
  };

  const fetchSpecialties = async () => {
    setLoading(true);
    try {
      const response = await apiService.getSpecialties({
        page: page + 1,
        page_size: pageSize,
        search: searchTerm || undefined,
      });

      if (response.success) {
        setSpecialties(response.data.items);
        setTotalRows(response.data.total);
      } else {
        showSnackbar(response.message || 'Failed to fetch specialties', 'error');
      }
    } catch (error) {
      showSnackbar('Error fetching specialties', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditMode(false);
    setCurrentItem(null);
    setFormData({
      department_id: '',
      name: '',
      description: '',
      taxonomy_code: '',
      is_active: 1,
    });
    setOpenDialog(true);
  };

  const handleEdit = (item) => {
    setEditMode(true);
    setCurrentItem(item);
    setFormData({
      department_id: item.department_id,
      name: item.name,
      description: item.description || '',
      taxonomy_code: item.taxonomy_code || '',
      is_active: item.is_active,
    });
    setOpenDialog(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure? This will delete all associated service zones.')) {
      const response = await apiService.deleteSpecialty(id);
      if (response.success) {
        showSnackbar('Specialty deleted successfully', 'success');
        fetchSpecialties();
      } else {
        showSnackbar(response.message || 'Failed to delete specialty', 'error');
      }
    }
  };

  const handleSubmit = async () => {
    if (!formData.department_id || !formData.name) {
      showSnackbar('Please fill in required fields', 'error');
      return;
    }

    try {
      let response;
      if (editMode) {
        response = await apiService.updateSpecialty(currentItem.id, formData);
      } else {
        response = await apiService.createSpecialty(formData);
      }

      if (response.success) {
        showSnackbar(`Specialty ${editMode ? 'updated' : 'created'} successfully`, 'success');
        setOpenDialog(false);
        fetchSpecialties();
      } else {
        showSnackbar(response.message || 'Operation failed', 'error');
      }
    } catch (error) {
      showSnackbar('Error saving specialty', 'error');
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
      title="Specialties"
      subtitle="Manage specialties within departments"
      onAdd={handleAdd}
      addButtonText="Add Specialty"
    >
      <Box sx={{ mb: 3 }}>
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search specialties"
          sx={{ width: 300 }}
        />
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>ID</strong></TableCell>
              <TableCell><strong>Specialty Name</strong></TableCell>
              <TableCell><strong>Taxonomy Code</strong></TableCell>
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
            ) : specialties.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No specialties found
                </TableCell>
              </TableRow>
            ) : (
              specialties.map((specialty) => (
                <TableRow key={specialty.id}>
                  <TableCell>{specialty.id}</TableCell>
                  <TableCell>{specialty.name}</TableCell>
                  <TableCell>{specialty.taxonomy_code || '-'}</TableCell>
                  <TableCell>{specialty.description || '-'}</TableCell>
                  <TableCell>
                    <Chip
                      label={specialty.is_active === 1 ? 'Active' : 'Inactive'}
                      color={specialty.is_active === 1 ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton size="small" onClick={() => handleEdit(specialty)} color="primary">
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" onClick={() => handleDelete(specialty.id)} color="error">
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
        <DialogTitle>{editMode ? 'Edit Specialty' : 'Add Specialty'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                select
                fullWidth
                label="Department"
                value={formData.department_id}
                onChange={(e) => setFormData({ ...formData, department_id: e.target.value })}
                required
              >
                {departments.map((dept) => (
                  <MenuItem key={dept.id} value={dept.id}>
                    {dept.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={8}>
              <TextField
                fullWidth
                label="Specialty Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Taxonomy Code"
                value={formData.taxonomy_code}
                onChange={(e) => setFormData({ ...formData, taxonomy_code: e.target.value })}
                placeholder="NUCC code"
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

export default Specialties;