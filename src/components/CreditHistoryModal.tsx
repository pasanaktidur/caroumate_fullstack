import * as React from 'react';

interface CreditHistoryModalProps {
  userId: string;
  transactions: any[];
  currentBalance: number;
  onClose: () => void;
  t: any;
}

export const CreditHistoryModal: React.FC<CreditHistoryModalProps> = (props) => {
  console.log('CreditHistoryModal props:', props);

  const {
    userId,
    transactions = [],
    currentBalance = 0,
    onClose,
    t
  } = props;

  // Error boundary
  const [hasError, setHasError] = React.useState(false);

  React.useEffect(() => {
    console.log('CreditHistoryModal mounted successfully');
  }, []);

  if (hasError) {
    return (
      <div style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        background: 'white',
        padding: '40px',
        borderRadius: '8px',
        zIndex: 999999,
        boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
      }}>
        <h2 style={{ color: 'red', marginBottom: '16px' }}>Component Error</h2>
        <p>There was an error rendering the modal.</p>
        <button onClick={onClose} style={{
          marginTop: '16px',
          padding: '8px 16px',
          background: '#666',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}>
          Close
        </button>
      </div>
    );
  }

  try {
    return (
      <div 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px'
        }}
        onClick={onClose}
      >
        <div 
          style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '32px',
            maxWidth: '800px',
            width: '100%',
            maxHeight: '80vh',
            overflow: 'auto',
            position: 'relative'
          }}
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          {/* Header */}
          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ 
              fontSize: '24px', 
              fontWeight: 'bold', 
              color: '#111', 
              marginBottom: '8px',
              margin: 0
            }}>
              📊 Credit History
            </h2>
            <p style={{ 
              fontSize: '14px', 
              color: '#666',
              margin: '8px 0 0 0'
            }}>
              Your credit transactions and usage
            </p>
            <button
              onClick={onClose}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'none',
                border: 'none',
                fontSize: '24px',
                cursor: 'pointer',
                padding: '8px',
                lineHeight: 1,
                color: '#666'
              }}
            >
              ×
            </button>
          </div>

          {/* Stats Cards */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '16px', 
            marginBottom: '24px' 
          }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '8px',
              padding: '20px',
              color: 'white'
            }}>
              <div style={{ fontSize: '12px', opacity: 0.9, marginBottom: '8px' }}>
                Current Balance
              </div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', margin: '8px 0' }}>
                {currentBalance}
              </div>
              <div style={{ fontSize: '11px', opacity: 0.8 }}>
                credits available
              </div>
            </div>

            <div style={{ 
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              borderRadius: '8px',
              padding: '20px',
              color: 'white'
            }}>
              <div style={{ fontSize: '12px', opacity: 0.9, marginBottom: '8px' }}>
                Total Transactions
              </div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', margin: '8px 0' }}>
                {Array.isArray(transactions) ? transactions.length : 0}
              </div>
              <div style={{ fontSize: '11px', opacity: 0.8 }}>
                all time
              </div>
            </div>

            <div style={{ 
              background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
              borderRadius: '8px',
              padding: '20px',
              color: 'white'
            }}>
              <div style={{ fontSize: '12px', opacity: 0.9, marginBottom: '8px' }}>
                User ID
              </div>
              <div style={{ fontSize: '14px', fontWeight: 'bold', marginTop: '8px' }}>
                {userId.substring(0, 20)}...
              </div>
              <div style={{ fontSize: '11px', opacity: 0.8, marginTop: '4px' }}>
                account
              </div>
            </div>
          </div>

          {/* Transactions */}
          <div>
            <h3 style={{ 
              fontSize: '18px', 
              fontWeight: '600', 
              color: '#111', 
              marginBottom: '16px',
              margin: '0 0 16px 0'
            }}>
              Recent Transactions
            </h3>

            {!Array.isArray(transactions) || transactions.length === 0 ? (
              <div style={{ 
                textAlign: 'center', 
                padding: '48px 24px', 
                backgroundColor: '#f9fafb',
                borderRadius: '8px'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
                <p style={{ color: '#666', marginBottom: '8px', margin: 0 }}>
                  No transactions yet
                </p>
                <p style={{ fontSize: '14px', color: '#999', margin: '8px 0 0 0' }}>
                  Start using CarouMate to see your history
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {transactions.slice(0, 10).map((tx, index) => {
                  if (!tx) return null;
                  
                  return (
                    <div
                      key={tx.id || `tx-${index}`}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '16px',
                        backgroundColor: '#f9fafb',
                        borderRadius: '8px',
                        border: '1px solid #e5e7eb'
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: '600', color: '#111', marginBottom: '4px' }}>
                          {tx.type || 'Transaction'}
                        </div>
                        <div style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>
                          {tx.description || 'No description'}
                        </div>
                        <div style={{ fontSize: '12px', color: '#999' }}>
                          {tx.timestamp ? new Date(tx.timestamp).toLocaleString() : 'Unknown date'}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', marginLeft: '16px' }}>
                        <div style={{ 
                          fontSize: '20px', 
                          fontWeight: 'bold',
                          color: (tx.amount || 0) > 0 ? '#10b981' : '#ef4444'
                        }}>
                          {(tx.amount || 0) > 0 ? '+' : ''}{tx.amount || 0}
                        </div>
                        <div style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>
                          Balance: {tx.balanceAfter || 0}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Close Button */}
          <div style={{ marginTop: '24px', textAlign: 'right' }}>
            <button
              onClick={onClose}
              style={{
                padding: '12px 24px',
                backgroundColor: '#6366f1',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Render error in CreditHistoryModal:', error);
    setHasError(true);
    return null;
  }
};
