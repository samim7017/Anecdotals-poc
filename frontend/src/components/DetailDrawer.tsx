import React, { useState } from 'react';
import { Anecdotal, BehaviorType, Status } from '../types/anecdotal';
import './DetailDrawer.css';

interface DetailDrawerProps {
  anecdotal: Anecdotal;
  onClose: () => void;
  onSave: (id: number, updates: Partial<Anecdotal>) => Promise<void>;
}

export const DetailDrawer: React.FC<DetailDrawerProps> = ({ anecdotal, onClose, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState<Partial<Anecdotal>>({
    description: anecdotal.description,
    status: anecdotal.status,
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedData({
      description: anecdotal.description,
      status: anecdotal.status,
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onSave(anecdotal.id, editedData);
      setIsEditing(false);
    } catch (error) {
      console.error('Error saving:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleInputChange = (field: keyof Anecdotal, value: string) => {
    setEditedData((prev) => ({ ...prev, [field]: value }));
  };

  const getBehaviorBadgeClass = (behaviorType: BehaviorType) => {
    switch (behaviorType) {
      case BehaviorType.POSITIVE:
        return 'badge-positive';
      case BehaviorType.NEGATIVE:
        return 'badge-negative';
      case BehaviorType.NEUTRAL:
        return 'badge-neutral';
      default:
        return '';
    }
  };

  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <div className="detail-drawer">
        <div className="drawer-header">
          <h2>Anecdotal Details</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="drawer-content">
          <div className="detail-section">
            <h3>Student Information</h3>
            <div className="detail-row">
              <span className="detail-label">Student Name:</span>
              <span className="detail-value">{anecdotal.studentName}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Grade:</span>
              <span className="detail-value">{anecdotal.grade}</span>
            </div>
          </div>

          <div className="detail-section">
            <h3>Teacher & Context</h3>
            <div className="detail-row">
              <span className="detail-label">Teacher:</span>
              <span className="detail-value">{anecdotal.teacherName}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Subject:</span>
              <span className="detail-value">{anecdotal.subject}</span>
            </div>
            {anecdotal.location && (
              <div className="detail-row">
                <span className="detail-label">Location:</span>
                <span className="detail-value">{anecdotal.location}</span>
              </div>
            )}
          </div>

          <div className="detail-section">
            <h3>Behavior Classification</h3>
            <div className="detail-row">
              <span className="detail-label">Type:</span>
              <span className={`badge ${getBehaviorBadgeClass(anecdotal.behaviorType)}`}>
                {anecdotal.behaviorType}
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Status:</span>
              {isEditing ? (
                <select
                  value={editedData.status}
                  onChange={(e) => handleInputChange('status', e.target.value)}
                  className="edit-select"
                >
                  <option value={Status.DRAFT}>Draft</option>
                  <option value={Status.SUBMITTED}>Submitted</option>
                  <option value={Status.REVIEWED}>Reviewed</option>
                </select>
              ) : (
                <span className={`status-badge status-${anecdotal.status.toLowerCase()}`}>
                  {anecdotal.status}
                </span>
              )}
            </div>
          </div>

          <div className="detail-section">
            <h3>Description</h3>
            {isEditing ? (
              <textarea
                value={editedData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className="edit-textarea"
                rows={6}
              />
            ) : (
              <p className="description-text">{anecdotal.description}</p>
            )}
          </div>

          <div className="detail-section">
            <h3>Timestamps</h3>
            <div className="detail-row">
              <span className="detail-label">Created:</span>
              <span className="detail-value">
                {new Date(anecdotal.createdAt).toLocaleString()}
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Updated:</span>
              <span className="detail-value">
                {new Date(anecdotal.updatedAt).toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        <div className="drawer-footer">
          {isEditing ? (
            <>
              <button className="btn btn-secondary" onClick={handleCancel} disabled={isSaving}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleSave} disabled={isSaving}>
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </>
          ) : (
            <button className="btn btn-primary" onClick={handleEdit}>
              Edit
            </button>
          )}
        </div>
      </div>
    </>
  );
};
