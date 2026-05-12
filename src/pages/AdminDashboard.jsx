import { useState, useEffect } from 'react';
import { Container, Table, Button, Tabs, Tab, Card, Spinner, Alert, Badge } from 'react-bootstrap';
import { Box, Typography, TextField, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import api from '../utils/api';

const AdminDashboard = () => {
  const [faculties, setFaculties] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const fetchData = async () => {
    try {
      const [facRes, leaveRes] = await Promise.all([
        api.get('/admin/faculties'),
        api.get('/admin/leaves')
      ]);
      setFaculties(facRes.data);
      setLeaves(leaveRes.data);
    } catch (err) {
      setError('Failed to fetch administrative data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpdateLeave = async (id, status) => {
    try {
      await api.put(`/admin/leaves/${id}/status`, { status });
      fetchData();
    } catch (err) {
      setError('Failed to update leave status');
    }
  };

  const filteredFaculties = faculties.filter(f => 
    f.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    f.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.facultyId?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <Container className="mt-5 text-center p-5"><Spinner animation="border" color="primary" /></Container>;

  return (
    <Container className="mt-4 pb-5">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900, color: '#1a237e', letterSpacing: '-0.5px' }}>
            Admin Control Center
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Manage faculty records and process institutional requests.
          </Typography>
        </Box>
        <Badge bg="dark" className="p-2 px-3 shadow-sm" style={{ borderRadius: '20px', fontSize: '0.85rem', fontWeight: 500 }}>
          Role: System Administrator
        </Badge>
      </Box>

      {error && <Alert variant="danger" dismissible onClose={() => setError('')} className="shadow-sm">{error}</Alert>}

      <Card className="shadow-sm border-0" style={{ borderRadius: '16px', overflow: 'hidden' }}>
        <Card.Body className="p-0">
          <Tabs defaultActiveKey="faculties" className="admin-tabs px-4 pt-3 bg-light border-0">
            <Tab eventKey="faculties" title="Faculty Management" className="p-4">
              <Box mb={4} display="flex" justifyContent="space-between" alignItems="center">
                <TextField
                  placeholder="Search faculty name, ID, or department..."
                  variant="outlined"
                  size="small"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon color="action" fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ 
                    width: '100%', 
                    maxWidth: '500px',
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                      background: '#fff'
                    }
                  }}
                />
                <Typography variant="body2" sx={{ fontWeight: 600, color: '#636e72' }}>
                  Total Faculties: {faculties.length}
                </Typography>
              </Box>

              <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid #eee' }}>
                <Table responsive hover className="mb-0 align-middle">
                  <thead style={{ background: '#f8f9fa' }}>
                    <tr>
                      <th className="ps-4">Faculty Name</th>
                      <th>Institution ID</th>
                      <th>Department</th>
                      <th>Designation</th>
                      <th className="pe-4">Contact Email</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredFaculties.length > 0 ? (
                      filteredFaculties.map(f => (
                        <tr key={f._id}>
                          <td className="ps-4" style={{ fontWeight: 700, color: '#2d3436' }}>{f.name}</td>
                          <td style={{ color: '#0984e3', fontWeight: 600 }}>{f.facultyId}</td>
                          <td><Badge bg="info" className="text-dark bg-opacity-10" style={{ fontWeight: 500 }}>{f.department}</Badge></td>
                          <td style={{ color: '#636e72' }}>{f.designation}</td>
                          <td className="pe-4" style={{ color: '#0984e3' }}>{f.email}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="text-center py-5 text-muted">No faculty records found matching your search.</td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            </Tab>

            <Tab eventKey="leaves" title="Leave Requests" className="p-4">
              <Box mb={3}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#2d3436' }}>Pending Approvals</Typography>
                <Typography variant="body2" color="textSecondary">Review and process leave applications from across all departments.</Typography>
              </Box>

              <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid #eee' }}>
                <Table responsive hover className="mb-0 align-middle">
                  <thead style={{ background: '#f8f9fa' }}>
                    <tr>
                      <th className="ps-4">Applicant</th>
                      <th>Type</th>
                      <th>Duration</th>
                      <th>Reason</th>
                      <th>Status</th>
                      <th className="text-end pe-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaves.length > 0 ? (
                      leaves.map(l => (
                        <tr key={l._id}>
                          <td className="ps-4">
                            <div style={{ fontWeight: 700, color: '#2d3436' }}>{l.facultyId?.name}</div>
                            <small style={{ color: '#636e72' }}>{l.facultyId?.department}</small>
                          </td>
                          <td><span style={{ fontWeight: 500 }}>{l.leaveType}</span></td>
                          <td>
                            <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                              {new Date(l.fromDate).toLocaleDateString()} - {new Date(l.toDate).toLocaleDateString()}
                            </div>
                          </td>
                          <td style={{ maxWidth: '250px', fontSize: '0.85rem' }}>{l.reason}</td>
                          <td>
                            <Badge 
                              bg={l.leaveStatus === 'Pending' ? 'warning' : l.leaveStatus === 'Approved' ? 'success' : 'danger'}
                              className={l.leaveStatus === 'Pending' ? 'text-dark' : ''}
                              style={{ padding: '6px 12px', borderRadius: '6px' }}
                            >
                              {l.leaveStatus}
                            </Badge>
                          </td>
                          <td className="text-end pe-4">
                            {l.leaveStatus === 'Pending' && (
                              <Box display="flex" justifyContent="flex-end" gap={2}>
                                <Button 
                                  variant="success" 
                                  size="sm" 
                                  onClick={() => handleUpdateLeave(l._id, 'Approved')}
                                  style={{ borderRadius: '8px', fontWeight: 600, padding: '5px 15px' }}
                                >
                                  Approve
                                </Button>
                                <Button 
                                  variant="outline-danger" 
                                  size="sm" 
                                  onClick={() => handleUpdateLeave(l._id, 'Rejected')}
                                  style={{ borderRadius: '8px', fontWeight: 600, padding: '5px 15px' }}
                                >
                                  Reject
                                </Button>
                              </Box>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center py-5 text-muted">No leave requests found in the system.</td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            </Tab>
          </Tabs>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default AdminDashboard;
