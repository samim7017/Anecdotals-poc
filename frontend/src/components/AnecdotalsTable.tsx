import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_ANECDOTALS, UPDATE_ANECDOTAL } from '../services/apollo-client';
import { Anecdotal, BehaviorType, Status, FilterInput } from '../types/anecdotal';
import { DetailDrawer } from './DetailDrawer';
import { Filters } from './Filters';
import './AnecdotalsTable.css';

export const AnecdotalsTable: React.FC = () => {
  const [selectedAnecdotal, setSelectedAnecdotal] = useState<Anecdotal | null>(null);
  const [filter, setFilter] = useState<FilterInput>({});

  const { loading, error, data, refetch } = useQuery(GET_ANECDOTALS, {
    variables: { filter, limit: 50, offset: 0 },
  });

  const [updateAnecdotal] = useMutation(UPDATE_ANECDOTAL, {
    onCompleted: () => {
      refetch();
    },
  });

  const handleRowClick = (anecdotal: Anecdotal) => {
    setSelectedAnecdotal(anecdotal);
  };

  const handleCloseDrawer = () => {
    setSelectedAnecdotal(null);
  };

  const handleSave = async (id: number, updates: Partial<Anecdotal>) => {
    try {
      await updateAnecdotal({
        variables: {
          id,
          updateAnecdotalInput: updates,
        },
      });
      setSelectedAnecdotal(null);
    } catch (err) {
      console.error('Error updating anecdotal:', err);
    }
  };

  const handleFilterChange = (newFilter: FilterInput) => {
    setFilter(newFilter);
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

  const getStatusBadgeClass = (status: Status) => {
    switch (status) {
      case Status.DRAFT:
        return 'status-draft';
      case Status.SUBMITTED:
        return 'status-submitted';
      case Status.REVIEWED:
        return 'status-reviewed';
      default:
        return '';
    }
  };

  if (loading) return <div className="loading">Loading anecdotals...</div>;
  if (error) return <div className="error">Error: {error.message}</div>;

  const anecdotals: Anecdotal[] = data?.anecdotals || [];

  return (
    <div className="anecdotals-container">
      <div className="header">
        <h1>Student Anecdotals</h1>
        <p className="subtitle">Track and manage student behavior records</p>
      </div>

      <Filters onFilterChange={handleFilterChange} currentFilter={filter} />

      <div className="table-container">
        <table className="anecdotals-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Teacher</th>
              <th>Grade</th>
              <th>Subject</th>
              <th>Behavior</th>
              <th>Status</th>
              <th>Date</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {anecdotals.length === 0 ? (
              <tr>
                <td colSpan={8} className="no-results">
                  No anecdotals found. Try adjusting your filters.
                </td>
              </tr>
            ) : (
              anecdotals.map((anecdotal) => (
                <tr
                  key={anecdotal.id}
                  onClick={() => handleRowClick(anecdotal)}
                  className="clickable-row"
                >
                  <td className="student-name">{anecdotal.studentName}</td>
                  <td>{anecdotal.teacherName}</td>
                  <td>{anecdotal.grade}</td>
                  <td>{anecdotal.subject}</td>
                  <td>
                    <span className={`badge ${getBehaviorBadgeClass(anecdotal.behaviorType)}`}>
                      {anecdotal.behaviorType}
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge ${getStatusBadgeClass(anecdotal.status)}`}>
                      {anecdotal.status}
                    </span>
                  </td>
                  <td className="date-cell">
                    {new Date(anecdotal.createdAt).toLocaleDateString()}
                  </td>
                  <td className="description-cell">
                    {anecdotal.description.substring(0, 60)}
                    {anecdotal.description.length > 60 ? '...' : ''}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selectedAnecdotal && (
        <DetailDrawer
          anecdotal={selectedAnecdotal}
          onClose={handleCloseDrawer}
          onSave={handleSave}
        />
      )}
    </div>
  );
};
