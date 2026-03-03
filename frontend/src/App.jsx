// src/App.jsx - Production version
import React, { useEffect, useState, useCallback } from 'react';
import { messaging, getToken, onMessage } from './firebase.js';

function App() {
  const [token, setToken] = useState('');
  const [notificationPermission, setNotificationPermission] = useState('');
  const [isSending, setIsSending] = useState(false);

  // 1. Get token on permission ✅
  const requestNotificationPermission = useCallback(async () => {
    try {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);

      if (permission === 'granted') {
        const token = await getToken(messaging, {
          vapidKey: 'BEKuZhoUFmNLDaBwGlPBhhev-yJ009563UuNEZN7qRXuNOjkxxVpxuMS4lXSSCb-e4FrrOWg5mKD_vH4kdWerfA'
        });
        
        setToken(token);
        console.log('✅ FCM Token:', token);
        
        // Register with backend
        await fetch('/api/register-token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: 'user#abc123',  // Real user ID from auth
            fcmToken: token
          })
        });
      }
    } catch (error) {
      console.error('FCM Error:', error);
    }
  }, []);

  // 2. Foreground notifications ✅
  useEffect(() => {
    if (!messaging) return;

    const unsubscribe = onMessage(messaging, (payload) => {
      console.log('📱 Foreground notification:', payload);
      
      new Notification(payload.notification.title, {
        body: payload.notification.body,
        icon: '/favicon.ico',
        badge: '/favicon.ico',
        tag: 'trade-alert'  // Prevents duplicates
      });
    });

    return unsubscribe;
  }, []);

  // 3. Test notification ✅
  const sendTestNotification = async () => {
    setIsSending(true);
    try {
      const response = await fetch('/api/notifications/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'user#abc123',
          title: '🔔 Test Trade Alert',
          body: 'New opportunity detected!',
          data: { 
            screen: 'trades',
            action: 'view_alert'
          }
        })
      });
      
      const result = await response.json();
      alert(`✅ Sent! Success: ${result.successCount || 'demo'}`);
    } catch (error) {
      console.error('Send failed:', error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="App" style={{ padding: '50px', textAlign: 'center' }}>
      <h1>🚀 FCM Demo - Trade Alerts</h1>
      
      <div style={{ 
        background: '#f0f8ff', 
        padding: '20px', 
        borderRadius: '10px', 
        margin: '20px 0' 
      }}>
        <p><strong>Status:</strong> {notificationPermission}</p>
        {token && (
          <p><strong>Token:</strong> {token.slice(0, 40)}...</p>
        )}
      </div>

      <div>
        <button 
          onClick={requestNotificationPermission}
          disabled={notificationPermission === 'granted'}
          style={{ 
            padding: '12px 24px', 
            margin: '10px',
            fontSize: '16px',
            borderRadius: '8px'
          }}
        >
          {notificationPermission === 'granted' ? '✅ Notifications Enabled' : '🔔 Enable Notifications'}
        </button>
        
        <button 
          onClick={sendTestNotification} 
          disabled={!token || isSending}
          style={{ 
            padding: '12px 24px', 
            margin: '10px',
            fontSize: '16px',
            background: token ? '#4CAF50' : '#ccc',
            color: 'white',
            border: 'none',
            borderRadius: '8px'
          }}
        >
          {isSending ? '📤 Sending...' : '📱 Send Test Notification'}
        </button>
      </div>
    </div>
  );
}

export default App;
