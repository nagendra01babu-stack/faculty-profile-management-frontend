import { useState, useEffect } from 'react';
import { Row, Col, Alert, Spinner } from 'react-bootstrap';
import { TextField, Button, Paper, Typography, Box } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import api from '../utils/api';

const ProfileForm = () => {
  const [formData, setFormData] = useState({
    facultyId: '',
    name: '',
    department: '',
    designation: '',
    email: '',
    mobileNumber: '',
    qualification: '',
    experience: '',
    dateOfJoining: ''
  });
  const [isExisting, setIsExisting] = useState(false);
  const [profileId, setProfileId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  const userId = localStorage.getItem('userId');
  const facultyRef = localStorage.getItem('facultyRef');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // If the user has a facultyRef tied to their account, fetch it
        if (facultyRef && facultyRef !== 'undefined' && facultyRef !== 'null') {
          const res = await api.get(`/faculty/${facultyRef}`);
          if (res.data) {
            // Format date for the text field (YYYY-MM-DD)
            const formattedDate = res.data.dateOfJoining 
              ? new Date(res.data.dateOfJoining).toISOString().split('T')[0] 
              : '';
              
            setFormData({
              ...res.data,
              dateOfJoining: formattedDate
            });
            setIsExisting(true);
            setProfileId(res.data._id);
          }
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [facultyRef]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    try {
      const payload = { ...formData, userId };
      let res;
      if (isExisting && profileId) {
        res = await api.put(`/faculty/${profileId}`, payload);
        setMessage({ type: 'success', text: 'Profile updated successfully!' });
      } else {
        res = await api.post('/faculty', payload);
        setIsExisting(true);
        setProfileId(res.data._id);
        localStorage.setItem('facultyRef', res.data._id);
        setMessage({ type: 'success', text: 'Profile created successfully!' });
      }
    } catch (err) {
      setMessage({ type: 'danger', text: err.response?.data?.message || 'Error saving profile' });
    }
  };

  if (loading) return <div className="text-center p-5"><Spinner animation="border" /></div>;

  return (
    <Paper elevation={0} sx={{ p: { xs: 2, md: 4 }, borderRadius: 3, background: 'rgba(255, 255, 255, 0.7)', backdropFilter: 'blur(10px)', border: '1px solid rgba(0,0,0,0.05)' }}>
      <Typography variant="h6" color="primary" gutterBottom sx={{ fontWeight: 700 }}>
        Personal & Academic Information
      </Typography>
      <Box mb={4}>
        <Typography variant="body2" color="textSecondary">
          Update your core faculty profile details here. These details are critical for institutional records.
        </Typography>
      </Box>

      {message.text && <Alert variant={message.type} className="mb-4">{message.text}</Alert>}

      <form onSubmit={handleSubmit}>
        <Row className="g-4">
          <Col md={6}>
            <TextField fullWidth label="Institution Faculty ID" name="facultyId" value={formData.facultyId} onChange={handleChange} required variant="outlined" />
          </Col>
          <Col md={6}>
            <TextField fullWidth label="Full Name" name="name" value={formData.name} onChange={handleChange} required variant="outlined" />
          </Col>
          <Col md={6}>
            <TextField fullWidth label="Department" name="department" value={formData.department} onChange={handleChange} required variant="outlined" />
          </Col>
          <Col md={6}>
            <TextField fullWidth label="Designation" name="designation" value={formData.designation} onChange={handleChange} required variant="outlined" />
          </Col>
          <Col md={6}>
            <TextField fullWidth type="email" label="Email Address" name="email" value={formData.email} onChange={handleChange} required variant="outlined" />
          </Col>
          <Col md={6}>
            <TextField fullWidth label="Mobile Number" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} required variant="outlined" />
          </Col>
          <Col md={4}>
            <TextField fullWidth label="Highest Qualification" name="qualification" value={formData.qualification} onChange={handleChange} required variant="outlined" />
          </Col>
          <Col md={4}>
            <TextField fullWidth type="number" label="Years of Experience" name="experience" value={formData.experience} onChange={handleChange} required variant="outlined" />
          </Col>
          <Col md={4}>
            <TextField fullWidth type="date" label="Date of Joining" name="dateOfJoining" value={formData.dateOfJoining} onChange={handleChange} required variant="outlined" InputLabelProps={{ shrink: true }} />
          </Col>
        </Row>
        
        <Box mt={4} display="flex" justifyContent="flex-end">
          <Button 
            type="submit" 
            variant="contained" 
            color="primary" 
            size="large"
            startIcon={<SaveIcon />}
            disableElevation
            sx={{ px: 4, py: 1.5, borderRadius: 2, fontWeight: 600, textTransform: 'none' }}
          >
            {isExisting ? 'Update Profile' : 'Save Profile'}
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default ProfileForm;
