import { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Spinner, Alert, Row, Col } from 'react-bootstrap';
import { Box, Typography, IconButton, TextField, Tooltip } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import api from '../utils/api';

const AcademicSection = ({ title, endpoint, fields, facultyId }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [currentRecord, setCurrentRecord] = useState({});
  const [isEdit, setIsEdit] = useState(false);
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      const res = await api.get(`/academic/${endpoint}?facultyId=${facultyId}`);
      setData(res.data);
    } catch (err) {
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (facultyId) {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [facultyId]);

  const handleShow = (record = {}) => {
    // Format dates for input fields if necessary
    const formattedRecord = { ...record };
    fields.forEach(f => {
      if (f.type === 'date' && record[f.name]) {
        formattedRecord[f.name] = new Date(record[f.name]).toISOString().split('T')[0];
      }
    });

    setCurrentRecord(formattedRecord);
    setIsEdit(!!record._id);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setCurrentRecord({});
    setIsEdit(false);
  };

  const handleChange = (e) => {
    setCurrentRecord({ ...currentRecord, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await api.put(`/academic/${endpoint}/${currentRecord._id}`, currentRecord);
      } else {
        await api.post(`/academic/${endpoint}`, { ...currentRecord, facultyId });
      }
      fetchData();
      handleClose();
    } catch (err) {
      setError('Error saving record');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await api.delete(`/academic/${endpoint}/${id}`);
        fetchData();
      } catch (err) {
        setError('Error deleting record');
      }
    }
  };

  if (loading) return <div className="text-center p-3"><Spinner animation="border" size="sm" /></div>;

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: '#34495e' }}>{title}</Typography>
        <Button variant="primary" className="d-flex align-items-center shadow-sm" onClick={() => handleShow()} style={{ borderRadius: '8px' }}>
          <AddIcon className="me-1" fontSize="small" /> Add New
        </Button>
      </Box>

      {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}

      <div style={{ background: '#fff', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.05)' }}>
        <Table responsive hover className="mb-0 align-middle">
          <thead style={{ background: '#f8f9fa' }}>
            <tr>
              {fields.map(f => <th key={f.name} style={{ borderBottom: 'none', color: '#7f8c8d', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{f.label}</th>)}
              <th className="text-end" style={{ borderBottom: 'none', color: '#7f8c8d', fontSize: '0.85rem' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((item) => (
                <tr key={item._id} style={{ borderBottom: '1px solid #f1f2f6' }}>
                  {fields.map(f => (
                    <td key={f.name} style={{ fontSize: '0.95rem', color: '#2c3e50' }}>
                      {f.type === 'date' ? new Date(item[f.name]).toLocaleDateString() : item[f.name]}
                    </td>
                  ))}
                  <td className="text-end">
                    <Tooltip title="Edit">
                      <IconButton size="small" sx={{ color: '#3498db' }} onClick={() => handleShow(item)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton size="small" sx={{ color: '#e74c3c' }} onClick={() => handleDelete(item._id)}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={fields.length + 1} className="text-center text-muted py-5" style={{ fontSize: '0.9rem' }}>
                  No records available. Click "Add New" to get started.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>

      <Modal show={showModal} onHide={handleClose} centered size="lg" backdrop="static">
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title style={{ fontWeight: 800, color: '#2c3e50' }}>{isEdit ? 'Edit' : 'Add New'} {title}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body className="pt-4 px-4">
            <Row className="g-4">
              {fields.map(f => (
                <Col md={f.colSize || 6} key={f.name}>
                  <TextField
                    fullWidth
                    label={f.label}
                    name={f.name}
                    type={f.type || 'text'}
                    value={currentRecord[f.name] || ''}
                    onChange={handleChange}
                    required={f.required}
                    variant="outlined"
                    InputLabelProps={f.type === 'date' ? { shrink: true } : {}}
                  />
                </Col>
              ))}
            </Row>
          </Modal.Body>
          <Modal.Footer className="border-0 pt-0 px-4 pb-4">
            <Button variant="light" onClick={handleClose} style={{ borderRadius: '8px', fontWeight: 600 }}>Cancel</Button>
            <Button variant="primary" type="submit" className="px-4 shadow-sm" style={{ borderRadius: '8px', fontWeight: 600 }}>
              {isEdit ? 'Save Changes' : 'Add Record'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Box>
  );
};

export default AcademicSection;
