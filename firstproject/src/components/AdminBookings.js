import React, { useState, useEffect } from 'react';

function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await fetch("http://localhost:4000/get");
      const data = await response.json();
      setBookings(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      setLoading(false);
    }
  };

  const deleteBooking = async (id) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      try {
        await fetch(`http://localhost:4000/delete/${id}`, {
          method: "DELETE"
        });
        fetchBookings(); // Refresh the list
      } catch (error) {
        console.error("Error deleting booking:", error);
      }
    }
  };

  return (
    <div style={{
      maxWidth: '1100px',
      margin: '100px auto 40px auto',
      padding: '30px',
      background: '#fff',
      borderRadius: '12px',
      boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
      minHeight: '70vh',
      fontFamily: 'Segoe UI, Arial, sans-serif'
    }}>
      <h1 style={{
        textAlign: 'center',
        marginBottom: '30px',
        color: '#2c3e50',
        fontWeight: 700,
        letterSpacing: '1px',
        fontSize: '2.2rem',
        borderBottom: '2px solid #f39c12',
        paddingBottom: '10px'
      }}>Hotel Bookings - Admin Panel</h1>
      {loading ? (
        <div style={{textAlign: 'center', color: '#888', fontSize: '1.2rem'}}>Loading bookings...</div>
      ) : bookings.length === 0 ? (
        <div style={{textAlign: 'center', color: '#888', fontSize: '1.2rem'}}>
          <h2>No bookings found</h2>
          <p>There are no reservations yet.</p>
        </div>
      ) : (
        <div style={{overflowX: 'auto'}}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginTop: '10px',
            background: '#fafbfc',
            borderRadius: '8px',
            overflow: 'hidden',
            fontSize: '1rem'
          }}>
            <thead>
              <tr style={{background: '#2c3e50', color: '#fff'}}>
                <th style={thStyle}>#</th>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Phone</th>
                <th style={thStyle}>Address</th>
                <th style={thStyle}>Room Type</th>
                <th style={thStyle}>Check-in</th>
                <th style={thStyle}>Check-out</th>
                <th style={thStyle}>Rooms</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking, index) => (
                <tr key={booking._id} style={index % 2 === 0 ? {background: '#fff'} : {background: '#f6f6f6'}}>
                  <td style={tdStyle}>{index + 1}</td>
                  <td style={tdStyle}>{booking.Name}</td>
                  <td style={tdStyle}>{booking.Email}</td>
                  <td style={tdStyle}>{booking.Phone}</td>
                  <td style={tdStyle}>{booking.Address}</td>
                  <td style={tdStyle}>{booking.Roomtype || 'N/A'}</td>
                  <td style={tdStyle}>{booking.Checkin}</td>
                  <td style={tdStyle}>{booking.Checkout}</td>
                  <td style={tdStyle}>{booking.Howmanyroom}</td>
                  <td style={tdStyle}>
                    <span style={{background: '#27ae60', color: 'white', padding: '5px 10px', borderRadius: '15px', fontSize: '12px'}}>✓ Booked</span>
                  </td>
                  <td style={tdStyle}>
                    <button 
                      style={deleteBtnStyle}
                      onClick={() => deleteBooking(booking._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div style={{textAlign: 'center', marginTop: '30px', color: '#2c3e50'}}>
        <p style={{fontSize: '1.1rem'}}>Total Bookings: <strong>{bookings.length}</strong></p>
      </div>
    </div>
  );
}

const thStyle = {
  padding: '14px 10px',
  fontWeight: 700,
  fontSize: '1rem',
  borderBottom: '2px solid #f39c12',
  textAlign: 'left',
  background: '#2c3e50',
  color: '#fff',
  letterSpacing: '0.5px'
};

const tdStyle = {
  padding: '12px 10px',
  borderBottom: '1px solid #eaeaea',
  textAlign: 'left',
  color: '#222',
  fontSize: '1rem'
};

const deleteBtnStyle = {
  backgroundColor: '#e74c3c',
  color: 'white',
  border: 'none',
  padding: '7px 15px',
  borderRadius: '5px',
  cursor: 'pointer',
  fontWeight: 600,
  fontSize: '0.95rem',
  transition: 'background 0.2s',
  marginLeft: '2px'
};

export default AdminBookings;