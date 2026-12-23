import { StrictMode, Component } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Runtime error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#080D14',
          color: '#F3F5F7',
          padding: '24px',
          fontFamily: 'JetBrains Mono, monospace'
        }}>
          <div style={{
            maxWidth: '560px',
            width: '100%',
            border: '1px solid rgba(226, 236, 245, 0.16)',
            background: 'rgba(14, 23, 34, 0.85)',
            padding: '28px',
            borderRadius: '16px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }} />
              <h1 style={{ color: '#F3F5F7', fontSize: '15px', fontWeight: 600, margin: 0 }}>
                Application Runtime Exception
              </h1>
            </div>
            <p style={{ color: '#B4C2CE', fontSize: '13px', lineHeight: 1.6, margin: '0 0 20px 0' }}>
              {this.state.error?.message || "An unexpected error occurred while rendering the interface."}
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                padding: '8px 18px',
                background: '#F3F5F7',
                color: '#080D14',
                border: 'none',
                borderRadius: '9999px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit'
              }}
            >
              Reload Interface
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
