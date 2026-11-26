'use client';

import React, { useEffect, useState } from 'react';
import { admin } from '@/lib/api';
import AdminTable from '@/components/admin/AdminTable';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';
import { formatDate } from '@/lib/utils';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await admin.getUsers();
      const responseData = res.data.data;
      setUsers(Array.isArray(responseData) ? responseData : responseData?.users || []);
    } catch (error) {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleStatus = async (id) => {
    try {
      setActionLoading(id);
      await admin.toggleUserStatus(id);
      toast.success('User status updated');
      fetchUsers();
    } catch (error) {
      toast.error('Failed to update user status');
    } finally {
      setActionLoading(null);
    }
  };

  const handleBan = async (id) => {
    if (!window.confirm('Are you sure you want to ban this user?')) return;
    try {
      setActionLoading(id);
      await admin.banUser(id);
      toast.success('User banned successfully');
      fetchUsers();
    } catch (error) {
      toast.error(error.message || 'Failed to ban user');
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this user? This cannot be undone.')) return;
    try {
      setActionLoading(id);
      await admin.deleteUser(id);
      toast.success('User deleted successfully');
      fetchUsers();
    } catch (error) {
      toast.error(error.message || 'Failed to delete user');
    } finally {
      setActionLoading(null);
    }
  };

  const getUserStatus = (user) => {
    if (user.status) return user.status;
    return user.isActive ? 'active' : 'suspended';
  };

  const columns = [
    {
      header: 'User',
      accessor: 'name',
      render: (row) => (
        <div>
          <div className="font-medium text-gray-900">{row.name}</div>
          <div className="text-sm text-gray-500">{row.email}</div>
        </div>
      )
    },
    { header: 'Role', accessor: 'role', render: (row) => <Badge status={row.role === 'ADMIN' ? 'active' : 'pending'} label={row.role} /> },
    { header: 'Status', accessor: 'status', render: (row) => <Badge status={getUserStatus(row)} /> },
    { header: 'Joined', accessor: 'createdAt', render: (row) => formatDate(row.createdAt) },
    {
      header: 'Actions',
      accessor: 'actions',
      render: (row) => {
        if (row.role === 'ADMIN') return <span className="text-xs text-gray-400">Admin</span>;
        const status = getUserStatus(row);
        return (
          <div className="flex gap-2 flex-wrap">
            <Button
              size="sm"
              variant={status === 'active' ? 'danger' : 'primary'}
              loading={actionLoading === row._id}
              onClick={() => handleToggleStatus(row._id)}
            >
              {status === 'active' ? 'Suspend' : 'Activate'}
            </Button>
            {status !== 'banned' && (
              <Button
                size="sm"
                variant="danger"
                loading={actionLoading === row._id}
                onClick={() => handleBan(row._id)}
              >
                Ban
              </Button>
            )}
            <Button
              size="sm"
              variant="ghost"
              className="text-red-600 hover:text-red-800"
              loading={actionLoading === row._id}
              onClick={() => handleDelete(row._id)}
            >
              Delete
            </Button>
          </div>
        );
      }
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Manage Users</h1>
        <p className="text-gray-500 mt-1">View and manage platform users.</p>
      </div>
      <AdminTable columns={columns} data={users} loading={loading} />
    </div>
  );
}
