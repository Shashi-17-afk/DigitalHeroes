/**
 * ActionBar.jsx
 * Sticky action bar with Copy, Download, and additional actions.
 * Handles all edge cases: empty content, browser API unavailability,
 * and repeated rapid clicks.
 */

import { useState, useCallback, useEffect, useRef } from 'react';

/**
 * Toast notification sub-component
 */
function Toast({ message, type, onDismiss }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), 2500);
    const dismissTimer = setTimeout(() => onDismiss(), 3000);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(dismissTimer);
    };
  }, [onDismiss]);

  return (
    <div
      className={`toast toast--${type}${exiting ? ' toast--exit' : ''}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span aria-hidden="true">
        {type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}
      </span>
      <span>{message}</span>
    </div>
  );
}

/**
 * @param {{
 *   readme: string,
 *   hasContent: boolean,
 * }} props
 */
function ActionBar({ readme, hasContent }) {
  const [toast, setToast] = useState(null); // { message, type }
  const [copyState, setCopyState] = useState('idle'); // 'idle' | 'success' | 'error'
  const copyTimeoutRef = useRef(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    };
  }, []);

  /**
   * Shows a toast message
   */
  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  /**
   * Copies README to clipboard with multiple fallback strategies
   */
  const handleCopy = useCallback(async () => {
    if (!readme || !readme.trim()) {
      showToast('Nothing to copy — generate a README first!', 'error');
      return;
    }

    try {
      // Primary: modern Clipboard API
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(readme);
        setCopyState('success');
        showToast('README copied to clipboard! 🎉', 'success');
      } else {
        // Fallback: document.execCommand (older browsers)
        const textArea = document.createElement('textarea');
        textArea.value = readme;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        textArea.style.top = '-9999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const success = document.execCommand('copy');
        document.body.removeChild(textArea);
        if (success) {
          setCopyState('success');
          showToast('README copied to clipboard! 🎉', 'success');
        } else {
          throw new Error('execCommand failed');
        }
      }
    } catch (err) {
      setCopyState('error');
      showToast('Copy failed. Please select and copy manually.', 'error');
      console.warn('[ActionBar] Copy error:', err);
    } finally {
      // Reset copy state after 2 seconds
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = setTimeout(() => {
        setCopyState('idle');
      }, 2000);
    }
  }, [readme, showToast]);

  /**
   * Downloads README.md as a file
   */
  const handleDownload = useCallback(() => {
    if (!readme || !readme.trim()) {
      showToast('Nothing to download — generate a README first!', 'error');
      return;
    }

    try {
      const blob = new Blob([readme], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'README.md';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      // Revoke URL after a short delay to allow download
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('README.md downloaded! 📥', 'success');
    } catch (err) {
      showToast('Download failed. Please try again.', 'error');
      console.warn('[ActionBar] Download error:', err);
    }
  }, [readme, showToast]);

  /**
   * Copy as raw text for manual use
   */
  const handleCopyRaw = useCallback(async () => {
    await handleCopy();
  }, [handleCopy]);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const copyLabel =
    copyState === 'success' ? '✅ Copied!' :
    copyState === 'error' ? '❌ Failed' :
    '📋 Copy Markdown';

  return (
    <>
      {/* Action Bar */}
      <div className="action-bar" role="region" aria-label="README actions">
        <div className="action-bar__inner">
          {/* Info */}
          <div className="action-bar__info">
            <p className="action-bar__title">
              {hasContent ? '✅ README Ready' : '⏳ Waiting for Input'}
            </p>
            <p className="action-bar__subtitle">
              {hasContent
                ? `${readme.length.toLocaleString()} characters generated`
                : 'Fill in project details and click Generate README'}
            </p>
          </div>

          {/* Action buttons */}
          <div className="action-bar__actions">
            <button
              id="copy-readme-btn"
              className={`btn ${
                copyState === 'success' ? 'btn--success' :
                copyState === 'error' ? 'btn--danger' :
                'btn--secondary'
              }`}
              onClick={handleCopy}
              type="button"
              disabled={!hasContent}
              aria-label={hasContent ? 'Copy README markdown to clipboard' : 'Generate README first to copy'}
              aria-disabled={!hasContent}
            >
              {copyLabel}
            </button>

            <button
              id="download-readme-btn"
              className="btn btn--primary"
              onClick={handleDownload}
              type="button"
              disabled={!hasContent}
              aria-label={hasContent ? 'Download README.md file' : 'Generate README first to download'}
              aria-disabled={!hasContent}
            >
              ⬇️ Download .md
            </button>
          </div>
        </div>
      </div>

      {/* Toast notifications */}
      {toast && (
        <div className="toast-container" aria-live="assertive" aria-atomic="true">
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onDismiss={dismissToast}
          />
        </div>
      )}
    </>
  );
}

export default ActionBar;
