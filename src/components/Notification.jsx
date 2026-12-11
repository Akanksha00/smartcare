import React, { useState, useEffect, useRef } from 'react';
import '../styles/global.css';

const Notification = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Appointment Reminder',
      text: 'Your appointment with Dr. Sarah Johnson is tomorrow at 10:00 AM',
      time: '2 hours ago',
      unread: true
    },
    {
      id: 2,
      title: 'Medicine Reminder',
      text: 'Time to take your Metformin 500mg',
      time: '5 hours ago',
      unread: true
    },
    {
      id: 3,
      title: 'Lab Report Available',
      text: 'Your CBC test report is now available to view',
      time: '1 day ago',
      unread: false
    },
    {
      id: 4,
      title: 'Prescription Updated',
      text: 'Dr. Lakshmi Iyer has updated your prescription',
      time: '2 days ago',
      unread: false
    },
    {
      id: 5,
      title: 'Health Tip',
      text: 'Remember to drink at least 8 glasses of water today!',
      time: '3 days ago',
      unread: false
    }
  ]);

  const notificationRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => n.unread).length;

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, unread: false } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  return (
    <div className="position-relative" ref={notificationRef}>
      <button
        className="btn btn-link text-decoration-none position-relative p-2"
        onClick={() => setIsOpen(!isOpen)}
      >
        <i className="bi bi-bell fs-5" style={{ color: 'var(--dark-navy)' }}></i>
        {unreadCount > 0 && (
          <span className="notification-badge">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="notification-panel slide-in-right">
          <div className="notification-header">
            <div>
              <h6 className="mb-0 fw-bold">Notifications</h6>
              <small className="opacity-75">{unreadCount} unread</small>
            </div>
            <button
              className="btn btn-sm btn-light rounded-circle"
              onClick={() => setIsOpen(false)}
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>

          <div className="notification-list">
            {notifications.length === 0 ? (
              <div className="text-center py-5">
                <i className="bi bi-bell-slash fs-1 text-muted"></i>
                <p className="text-muted mt-3">No notifications</p>
              </div>
            ) : (
              <>
                {unreadCount > 0 && (
                  <button
                    className="btn btn-sm btn-outline-primary w-100 mb-3"
                    onClick={markAllAsRead}
                  >
                    Mark all as read
                  </button>
                )}
                
                {notifications.map(notification => (
                  <div
                    key={notification.id}
                    className={`notification-item ${notification.unread ? 'unread' : ''}`}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div className="d-flex justify-content-between align-items-start">
                      <div className="flex-1">
                        <h6 className="notification-title">{notification.title}</h6>
                        <p className="notification-text mb-1">{notification.text}</p>
                        <span className="notification-time">{notification.time}</span>
                      </div>
                      <button
                        className="btn btn-link text-decoration-none text-muted p-0 ms-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteNotification(notification.id);
                        }}
                      >
                        <i className="bi bi-x"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>

          <div className="p-3 border-top">
            <button className="btn btn-primary w-100 rounded-pill">
              View All Notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notification;
