import React, { useState } from 'react';

const Trash = () => {
  const [trashItems, setTrashItems] = useState([
    {
      id: 1,
      name: 'Old Research Notes',
      type: 'Project',
      deletedDate: '2024-02-15',
      size: '2.3 MB',
      originalLocation: 'Science Project'
    },
    {
      id: 2,
      name: 'Draft Document',
      type: 'Document',
      deletedDate: '2024-02-14',
      size: '1.1 MB',
      originalLocation: 'Mathematics Research'
    },
    {
      id: 3,
      name: 'Test File',
      type: 'File',
      deletedDate: '2024-02-13',
      size: '0.5 MB',
      originalLocation: 'Physics Lab'
    },
    {
      id: 4,
      name: 'Backup Data',
      type: 'Archive',
      deletedDate: '2024-02-12',
      size: '15.7 MB',
      originalLocation: 'Private Projects'
    },
    {
      id: 5,
      name: 'Temporary Notes',
      type: 'Document',
      deletedDate: '2024-02-11',
      size: '0.8 MB',
      originalLocation: 'Biology Study'
    }
  ]);

  const [selectedItems, setSelectedItems] = useState(new Set());

  const handleSelectItem = (itemId) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(itemId)) {
      newSelected.delete(itemId);
    } else {
      newSelected.add(itemId);
    }
    setSelectedItems(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedItems.size === trashItems.length) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(trashItems.map(item => item.id)));
    }
  };

  const handleRestore = () => {
    if (selectedItems.size === 0) return;
    
    const itemsToRestore = trashItems.filter(item => selectedItems.has(item.id));
    console.log('Restoring items:', itemsToRestore);
    
    // Remove restored items from trash
    setTrashItems(prev => prev.filter(item => !selectedItems.has(item.id)));
    setSelectedItems(new Set());
    
    alert(`${itemsToRestore.length} item(s) restored successfully!`);
  };

  const handlePermanentDelete = () => {
    if (selectedItems.size === 0) return;
    
    if (window.confirm(`Are you sure you want to permanently delete ${selectedItems.size} item(s)? This action cannot be undone.`)) {
      setTrashItems(prev => prev.filter(item => !selectedItems.has(item.id)));
      setSelectedItems(new Set());
      alert(`${selectedItems.size} item(s) permanently deleted!`);
    }
  };

  const handleEmptyTrash = () => {
    if (window.confirm('Are you sure you want to empty the entire trash? This action cannot be undone.')) {
      setTrashItems([]);
      setSelectedItems(new Set());
      alert('Trash emptied successfully!');
    }
  };

  const getTypeIcon = (type) => {
    const icons = {
      'Project': '⊡',
      'Document': '⊞',
      'File': '⊟',
      'Archive': '◐'
    };
    return icons[type] || '⊞';
  };

  const getTypeColor = (type) => {
    const colors = {
      'Project': '#1976d2',
      'Document': '#28a745',
      'File': '#ffc107',
      'Archive': '#6c757d'
    };
    return colors[type] || '#6c757d';
  };

  return (
    <div>
      <div className="page-title">
        <h1>Trash</h1>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            className="action-btn secondary"
            onClick={handleEmptyTrash}
            disabled={trashItems.length === 0}
          >
            Empty Trash
          </button>
        </div>
      </div>

      {/* Trash Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div className="project-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>🗑️</div>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#dc3545', marginBottom: '4px' }}>
            {trashItems.length}
          </div>
          <div style={{ color: '#6c757d' }}>Items in Trash</div>
        </div>
        <div className="project-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📊</div>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#6c757d', marginBottom: '4px' }}>
            {trashItems.reduce((sum, item) => sum + parseFloat(item.size), 0).toFixed(1)} MB
          </div>
          <div style={{ color: '#6c757d' }}>Total Size</div>
        </div>
        <div className="project-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>⏰</div>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#6c757d', marginBottom: '4px' }}>
            {Math.max(...trashItems.map(item => new Date(item.deletedDate).getTime()), 0) > 0 
              ? Math.ceil((Date.now() - Math.max(...trashItems.map(item => new Date(item.deletedDate).getTime()))) / (1000 * 60 * 60 * 24))
              : 0
            }
          </div>
          <div style={{ color: '#6c757d' }}>Days Old</div>
        </div>
      </div>

      {/* Action Bar */}
      {trashItems.length > 0 && (
        <div className="project-card" style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={selectedItems.size === trashItems.length && trashItems.length > 0}
                  onChange={handleSelectAll}
                />
                Select All
              </label>
              <span style={{ color: '#6c757d' }}>
                {selectedItems.size} of {trashItems.length} selected
              </span>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                className="action-btn secondary"
                onClick={handleRestore}
                disabled={selectedItems.size === 0}
              >
                Restore Selected
              </button>
              <button
                className="action-btn primary"
                onClick={handlePermanentDelete}
                disabled={selectedItems.size === 0}
                style={{ backgroundColor: '#dc3545', borderColor: '#dc3545' }}
              >
                Delete Forever
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Trash Items List */}
      {trashItems.length === 0 ? (
        <div className="project-card" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ fontSize: '64px', marginBottom: '20px' }}>🗑️</div>
          <h3 style={{ marginBottom: '12px', color: '#6c757d' }}>Trash is Empty</h3>
          <p style={{ color: '#6c757d', margin: 0 }}>Deleted items will appear here</p>
        </div>
      ) : (
        <div className="project-card">
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e9ecef' }}>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: '#495057' }}>
                    <input
                      type="checkbox"
                      checked={selectedItems.size === trashItems.length && trashItems.length > 0}
                      onChange={handleSelectAll}
                    />
                  </th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: '#495057' }}>Name</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: '#495057' }}>Type</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: '#495057' }}>Original Location</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: '#495057' }}>Size</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: '#495057' }}>Deleted Date</th>
                </tr>
              </thead>
              <tbody>
                {trashItems.map((item) => (
                  <tr
                    key={item.id}
                    style={{
                      borderBottom: '1px solid #e9ecef',
                      cursor: 'pointer',
                      backgroundColor: selectedItems.has(item.id) ? '#f8f9fa' : 'transparent'
                    }}
                    onClick={() => handleSelectItem(item.id)}
                  >
                    <td style={{ padding: '12px' }}>
                      <input
                        type="checkbox"
                        checked={selectedItems.has(item.id)}
                        onChange={() => handleSelectItem(item.id)}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '20px' }}>{getTypeIcon(item.type)}</span>
                        <span style={{ fontWeight: '500' }}>{item.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span
                        style={{
                          padding: '4px 8px',
                          backgroundColor: '#f8f9fa',
                          color: getTypeColor(item.type),
                          borderRadius: '12px',
                          fontSize: '12px',
                          fontWeight: '600',
                          border: `1px solid ${getTypeColor(item.type)}20`
                        }}
                      >
                        {item.type}
                      </span>
                    </td>
                    <td style={{ padding: '12px', color: '#6c757d' }}>{item.originalLocation}</td>
                    <td style={{ padding: '12px', color: '#6c757d' }}>{item.size}</td>
                    <td style={{ padding: '12px', color: '#6c757d' }}>
                      {new Date(item.deletedDate).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Trash;
