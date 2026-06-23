import './App.css'

import { authentication, createDirectus, realtime } from '@directus/sdk';
import { useState, useEffect } from 'react';

const url = 'http://localhost:8055';

const client = createDirectus(url).with(authentication()).with(realtime());

export default function App() {
  const [messageHistory, setMessageHistory] = useState([]);
  const [connectionStatus, setConnectionStatus] = useState('disconnected');
  const [authStatus, setAuthStatus] = useState('idle');
  const [authError, setAuthError] = useState('');
  const [sendStatus, setSendStatus] = useState('idle');

  useEffect(() => {
    const offMessage = client.onWebSocket('message', function (data) {
      if (data.type == 'auth' && data.status == 'ok') {
        setAuthStatus('success');
        setAuthError('');
        readAllMessages();
        subscribe('create');
      }

      if (data.type == 'auth' && data.status == 'error') {
        setAuthStatus('error');
        setAuthError(data.error?.message || 'Authentication failed');
      }

      if (data.type === 'items' && data.uid === 'init-read') {
        const items = Array.isArray(data.data) ? data.data : [data.data];
        for (const item of items.reverse()) {
          if (item) addMessageToList(item);
        }
      }
    });

    const offOpen = client.onWebSocket('open', () =>
      setConnectionStatus('connected')
    );
    const offClose = client.onWebSocket('close', () =>
      setConnectionStatus('disconnected')
    );
    const offError = client.onWebSocket('error', () =>
      setConnectionStatus('error')
    );

    return () => {
      offMessage();
      offOpen();
      offClose();
      offError();
    };
  }, []);

  const loginSubmit = async (event) => {
    event.preventDefault();
    const email = event.target.elements.email.value;
    const password = event.target.elements.password.value;

    setAuthStatus('pending');
    setAuthError('');

    try {
      await client.login({ email, password });
      setConnectionStatus('connecting');
      client.connect();
    } catch (error) {
      setAuthStatus('error');
      setAuthError(error?.message || 'Login request failed');
    }
  };

  async function subscribe(event) {
    const { subscription } = await client.subscribe('messages', {
      event,
      query: {
        fields: ['*', 'user_created.first_name'],
      },
    });

    for await (const message of subscription) {
      console.log('receiveMessage', message);
      receiveMessage(message);
    }
  }

  function readAllMessages() {
    client.sendMessage({
      type: 'items',
      collection: 'messages',
      action: 'read',
      uid: 'init-read',
      query: {
        limit: 10,
        sort: '-date_created',
        fields: ['*', 'user_created.first_name'],
      },
    });
  }

  function receiveMessage(data) {
    if (data.type == 'subscription' && data.event == 'init') {
      console.log('subscription started');
    }
    if (data.type == 'subscription' && data.event == 'create') {
      addMessageToList(data.data[0]);
    }
  }

  function addMessageToList(message) {
    setMessageHistory((prev) => {
      if (prev.some((m) => m.id === message.id)) return prev;
      return [...prev, message];
    });
  }

  const messageSubmit = (event) => {
    event.preventDefault();

    const text = event.target.elements.text.value;

    setSendStatus('sending');

    try {
      client.sendMessage({
        type: 'items',
        collection: 'messages',
        action: 'create',
        data: { text },
      });
      setSendStatus('sent');
      setTimeout(() => setSendStatus('idle'), 3000);
      event.target.reset();
    } catch (error) {
      console.error('sendMessage failed', error);
      setSendStatus('error');
    }
  };

  return (
    <div className='App'>
      <div className={`status-badge status-${connectionStatus}`}>
        Connection: {connectionStatus}
      </div>

      <form onSubmit={loginSubmit}>
        <label htmlFor='email'>Email</label>
        <input type='email' id='email' defaultValue='cindy@gmail.com' />
        <label htmlFor='password'>Password</label>
        <input type='password' id='password' defaultValue='1111' />
        <input type='submit' value='Login' />
      </form>

      {authStatus === 'pending' && (
        <p className='status-msg status-pending'>Authenticating…</p>
      )}
      {authStatus === 'success' && (
        <p className='status-msg status-success'>✓ Authenticated</p>
      )}
      {authStatus === 'error' && (
        <p className='status-msg status-error'>✗ {authError}</p>
      )}

      <ol>
        {messageHistory.map((message) => (
          <li key={message.id}>
            {message.user_created?.first_name}: {message.text}
          </li>
        ))}
      </ol>

      <form onSubmit={messageSubmit}>
        <label htmlFor='message'>Message</label>
        <input type='text' id='text' />
        <input type='submit' value='Send' />
      </form>

      {sendStatus === 'sending' && (
        <p className='status-msg status-pending'>Sending…</p>
      )}
      {sendStatus === 'sent' && (
        <p className='status-msg status-success'>✓ Message sent</p>
      )}
      {sendStatus === 'error' && (
        <p className='status-msg status-error'>✗ Failed to send message</p>
      )}
    </div>
  );
}
