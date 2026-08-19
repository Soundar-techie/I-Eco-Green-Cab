import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { storage } from '../utils/storage';
import { statusBadgeClass } from '../utils/validation';
import EmptyState from '../components/EmptyState';
import './BookingConfirmation.css';

export default function BookingConfirmation() {
  const { bookingId } = useParams();
  const bookings = storage.getBookings();
  const booking = bookings.find((b) => b.id === bookingId);

  if (!booking) {
    return (
      <div className="section">
        <div className="container">
          <EmptyState
            title="Booking not found"
            message="We couldn't find this booking."
            actionLabel="Go to My Bookings"
            actionTo="/my-bookings"
          />
        </div>
      </div>
    );
  }

  return (
    <section className="section">
      <div className="container confirmation-wrap">
        <div className="card confirmation-card">
          <div className="confirmation-icon">&#10003;</div>
          <h1>Booking Confirmed</h1>
          <p>Your EV cab has been booked successfully.</p>

          <div className="confirmation-id">Booking ID: {booking.id}</div>

          <div className="confirmation-details">
            <div className="confirmation-row">
              <span>Customer</span>
              <strong>{booking.customerName}</strong>
            </div>
            <div className="confirmation-row">
              <span>Pickup</span>
              <strong>{booking.pickup}</strong>
            </div>
            <div className="confirmation-row">
              <span>Destination</span>
              <strong>{booking.destination}</strong>
            </div>
            <div className="confirmation-row">
              <span>EV Model</span>
              <strong>{booking.evCarName}</strong>
            </div>
            <div className="confirmation-row">
              <span>Date</span>
              <strong>{booking.bookingDate}</strong>
            </div>
            <div className="confirmation-row">
              <span>Time</span>
              <strong>{booking.bookingTime}</strong>
            </div>
            <div className="confirmation-row">
              <span>Fare</span>
              <strong>&#8377;{booking.fare}</strong>
            </div>
            <div className="confirmation-row">
              <span>Payment Status</span>
              <strong className={`badge ${booking.paymentStatus === 'Paid' ? 'badge-confirmed' : 'badge-pending'}`}>{booking.paymentStatus}</strong>
            </div>
            <div className="confirmation-row">
              <span>Booking Status</span>
              <strong className={`badge ${statusBadgeClass(booking.status)}`}>{booking.status}</strong>
            </div>
          </div>

          <div className="confirmation-actions">
            <Link to="/my-bookings" className="btn btn-primary">View My Bookings</Link>
            <Link to="/" className="btn btn-outline">Back to Home</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
