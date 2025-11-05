import React, { Component } from 'react';
import axios from 'axios';

class JobList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      jobs: [],
      loading: true,
    };
  }

  componentDidMount() {
    axios.get('http://127.0.0.1:8000/api/jobs/')
      .then(res => {
        this.setState({ jobs: res.data, loading: false });
      })
      .catch(err => {
        console.error(err);
        this.setState({ loading: false });
      });
  }

  render() {
    const { jobs, loading } = this.state;
    return (
      <main style={{ padding: '20px' }}>
        <h2>Available Jobs</h2>
        {loading ? (
          <p>Loading...</p>
        ) : jobs.length > 0 ? (
          jobs.map(job => (
            <div key={job.id} style={{
              background: '#f9f9f9', padding: '15px',
              borderRadius: '10px', margin: '10px 0', boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
            }}>
              <h3>{job.title}</h3>
              <p><b>Company:</b> {job.company}</p>
              <p><b>Location:</b> {job.location}</p>
              <p><b>Skills:</b> {job.skills}</p>
            </div>
          ))
        ) : (
          <p>No jobs found.</p>
        )}
      </main>
    );
  }
}

export default JobList;
