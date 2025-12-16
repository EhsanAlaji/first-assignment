import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-vh-100 d-flex align-items-center bg-light">
      <div className="container text-center py-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="mb-4">
              <span className="d-inline-block rounded-circle bg-white shadow-sm p-4" style={{ fontSize: '3.5rem' }}>
                🔎
              </span>
            </div>

            <h1 className="display-4 fw-bold text-dark">404</h1>
            <p className="lead text-muted mb-4">We can't find the page you're looking for.</p>

            <p className="mb-4">It might have been moved, renamed, or might never have existed. Try one of the options below.</p>

            <div className="d-flex justify-content-center gap-2 mb-4">
              <Link to="/" className="btn btn-primary btn-lg shadow">
                Take me home
              </Link>
              <button className="btn btn-outline-secondary btn-lg" onClick={() => window.history.back()}>
                Go back
              </button>
            </div>

            <div className="text-muted small">
              Or check the URL for typos, or visit our <Link to="/Contact">Contact</Link> page for help.
            </div>

            <div className="mt-5">
              <small className="text-muted">Tip: Press <kbd>Esc</kbd> then <kbd>H</kbd> to open the help (if available).</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
