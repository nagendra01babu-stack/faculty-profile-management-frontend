import { useState, useEffect } from 'react';
import { Container, Tab, Tabs, Card, Spinner, Alert } from 'react-bootstrap';
import api from '../utils/api';
import ProfileForm from '../components/ProfileForm';
import AcademicSection from '../components/AcademicSection';

const FacultyDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const facultyRef = localStorage.getItem('facultyRef');
  
  useEffect(() => {
    // Placeholder for fetching initial data
    setTimeout(() => setLoading(false), 500);
  }, []);

  if (loading) return <Container className="mt-5 text-center"><Spinner animation="border" /></Container>;
  if (error) return <Container className="mt-5"><Alert variant="danger">{error}</Alert></Container>;

  return (
    <Container className="mt-4">
      <h2 className="mb-4" style={{ fontWeight: 600, color: '#2c3e50' }}>Faculty Dashboard</h2>
      <Card className="shadow-sm border-0" style={{ borderRadius: '12px' }}>
        <Card.Body className="p-4">
          <Tabs defaultActiveKey="profile" id="faculty-tabs" className="mb-4 custom-tabs">
            <Tab eventKey="profile" title="Profile Info">
              <ProfileForm />
            </Tab>
            <Tab eventKey="publications" title="Publications">
              <AcademicSection 
                title="Publications" 
                endpoint="publications" 
                facultyId={facultyRef}
                fields={[
                  { name: 'paperTitle', label: 'Paper Title', required: true, colSize: 12 },
                  { name: 'journalName', label: 'Journal Name' },
                  { name: 'conferenceName', label: 'Conference Name' },
                  { name: 'isbnIssn', label: 'ISBN/ISSN' },
                  { name: 'publicationYear', label: 'Year', type: 'number', required: true },
                  { name: 'indexingDetails', label: 'Indexing Details' },
                  { name: 'doi', label: 'DOI' },
                ]}
              />
            </Tab>
            <Tab eventKey="courses" title="Courses Handled">
              <AcademicSection 
                title="Courses Handled" 
                endpoint="courses" 
                facultyId={facultyRef}
                fields={[
                  { name: 'courseName', label: 'Course Name', required: true },
                  { name: 'subjectCode', label: 'Subject Code', required: true },
                  { name: 'semester', label: 'Semester', required: true },
                  { name: 'academicYear', label: 'Academic Year', required: true },
                  { name: 'section', label: 'Section' },
                ]}
              />
            </Tab>
            <Tab eventKey="patents" title="Patents">
              <AcademicSection 
                title="Patents" 
                endpoint="patents" 
                facultyId={facultyRef}
                fields={[
                  { name: 'patentTitle', label: 'Patent Title', required: true, colSize: 12 },
                  { name: 'applicationNumber', label: 'Application No.', required: true },
                  { name: 'filingDate', label: 'Filing Date', type: 'date', required: true },
                  { name: 'publishedDate', label: 'Published Date', type: 'date' },
                  { name: 'patentStatus', label: 'Status' },
                ]}
              />
            </Tab>
            <Tab eventKey="projects" title="Projects Guided">
              <AcademicSection 
                title="Projects Guided" 
                endpoint="projects" 
                facultyId={facultyRef}
                fields={[
                  { name: 'projectTitle', label: 'Project Title', required: true, colSize: 12 },
                  { name: 'studentName', label: 'Student Name', required: true },
                  { name: 'academicYear', label: 'Academic Year', required: true },
                  { name: 'projectDomain', label: 'Project Domain', required: true },
                ]}
              />
            </Tab>
            <Tab eventKey="workshops" title="Workshops">
              <AcademicSection 
                title="Workshops" 
                endpoint="workshops" 
                facultyId={facultyRef}
                fields={[
                  { name: 'workshopTitle', label: 'Workshop Title', required: true, colSize: 12 },
                  { name: 'organizationName', label: 'Organization', required: true },
                  { name: 'duration', label: 'Duration', required: true },
                  { name: 'date', label: 'Date', type: 'date', required: true },
                ]}
              />
            </Tab>
            <Tab eventKey="fdps" title="FDPs">
              <AcademicSection 
                title="FDPs" 
                endpoint="fdps" 
                facultyId={facultyRef}
                fields={[
                  { name: 'fdpTitle', label: 'FDP Title', required: true, colSize: 12 },
                  { name: 'organization', label: 'Organization', required: true },
                  { name: 'duration', label: 'Duration', required: true },
                  { name: 'date', label: 'Date', type: 'date', required: true },
                ]}
              />
            </Tab>
            <Tab eventKey="responsibilities" title="Responsibilities">
              <AcademicSection 
                title="Additional Responsibilities" 
                endpoint="responsibilities" 
                facultyId={facultyRef}
                fields={[
                  { name: 'responsibilityName', label: 'Responsibility', required: true },
                  { name: 'role', label: 'Role', required: true },
                  { name: 'duration', label: 'Duration', required: true },
                  { name: 'description', label: 'Description', colSize: 12 },
                ]}
              />
            </Tab>
            <Tab eventKey="leaves" title="Leave Management">
              <AcademicSection 
                title="Leaves" 
                endpoint="leaves" 
                facultyId={facultyRef}
                fields={[
                  { name: 'leaveType', label: 'Leave Type', required: true },
                  { name: 'fromDate', label: 'From Date', type: 'date', required: true },
                  { name: 'toDate', label: 'To Date', type: 'date', required: true },
                  { name: 'reason', label: 'Reason', required: true, colSize: 12 },
                ]}
              />
            </Tab>
            <Tab eventKey="feedback" title="Student Feedback">
              <AcademicSection 
                title="Student Feedback" 
                endpoint="feedback" 
                facultyId={facultyRef}
                fields={[
                  { name: 'subject', label: 'Subject', required: true },
                  { name: 'semester', label: 'Semester', required: true },
                  { name: 'rating', label: 'Rating (1-5)', type: 'number', required: true },
                  { name: 'comments', label: 'Comments', colSize: 12 },
                ]}
              />
            </Tab>
          </Tabs>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default FacultyDashboard;
