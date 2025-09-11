/**
 * Dashboard page component
 */

import { useState } from 'react';
import { PlusIcon, ArrowRightOnRectangleIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../context/AuthContext';
import { useUsers } from '../hooks/useUsers';
import type { User, CreateUserRequest, UpdateUserRequest } from '../types';
import { Button, Card, CardHeader, CardTitle, Modal } from '../components/ui';
import { UserTable } from '../components/UserTable';
import { UserForm } from '../components/forms/UserForm';
import { UserDetails } from '../components/UserDetails';

/**
 * Dashboard page component
 */
export function Dashboard() {
  const { user, logout, canCreateUsers, canManageUsers } = useAuth();
  const { users, loading, error, createUser, updateUser, deleteUser, refreshUsers, clearError } = useUsers();
  
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  /**
   * Handle view user
   */
  const handleViewUser = (user: User): void => {
    setSelectedUser(user);
    setIsViewModalOpen(true);
  };

  /**
   * Handle edit user
   */
  const handleEditUser = (user: User): void => {
    setSelectedUser(user);
    setIsEditModalOpen(true);
  };

  /**
   * Handle delete user
   */
  const handleDeleteUser = (user: User): void => {
    // Only allow deletion of active users
    if (!user.isActive) {
      return; // Do nothing if user is inactive
    }
    
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };


  /**
   * Confirm delete user
   */
  const confirmDeleteUser = async (): Promise<void> => {
    if (selectedUser) {
      const success = await deleteUser(selectedUser.id, true); // true = refresh after delete
      if (success) {
        setIsDeleteModalOpen(false);
        setSelectedUser(null);
        // Optionally show a success message
        console.log(`Usuario ${selectedUser.nombre} ${selectedUser.apellido} eliminado exitosamente`);
      }
    }
  };

  /**
   * Handle create user success
   */
  const handleCreateSuccess = (): void => {
    setIsCreateModalOpen(false);
  };

  /**
   * Handle edit user success
   */
  const handleEditSuccess = (): void => {
    setIsEditModalOpen(false);
    setSelectedUser(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="mt-1 text-sm text-gray-600">
                Bienvenido, {user?.nombre} {user?.apellido}
              </p>
            </div>
            <Button
              variant="outline"
              onClick={logout}
            >
              <ArrowRightOnRectangleIcon className="h-5 w-5 mr-2" />
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Gestión de Usuarios</CardTitle>
                <div className="flex space-x-2">
                  <Button 
                    variant="outline"
                    onClick={refreshUsers}
                    disabled={loading}
                    title="Actualizar lista"
                  >
                    <ArrowPathIcon className="h-5 w-5 mr-2" />
                    Actualizar
                  </Button>
                  {canCreateUsers() && (
                    <Button onClick={() => setIsCreateModalOpen(true)}>
                      <PlusIcon className="h-5 w-5 mr-2" />
                      Nuevo Usuario
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>

            {error && (
              <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error.message}
                <button
                  onClick={clearError}
                  className="ml-2 text-red-600 hover:text-red-800"
                >
                  ×
                </button>
              </div>
            )}

            <UserTable
              users={users}
              loading={loading}
              onView={handleViewUser}
              onEdit={handleEditUser}
              onDelete={handleDeleteUser}
              canManage={canManageUsers()}
            />
          </Card>
        </div>
      </main>

      {/* Create User Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Crear Nuevo Usuario"
        size="lg"
      >
        <UserForm
          onSubmit={(data) => createUser(data as CreateUserRequest)}
          onSuccess={handleCreateSuccess}
          onCancel={() => setIsCreateModalOpen(false)}
        />
      </Modal>

      {/* Edit User Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Editar Usuario"
        size="lg"
      >
        {selectedUser && (
          <UserForm
            user={selectedUser}
            onSubmit={(data) => updateUser(selectedUser.id, data as UpdateUserRequest)}
            onSuccess={handleEditSuccess}
            onCancel={() => setIsEditModalOpen(false)}
            isEdit
          />
        )}
      </Modal>

      {/* View User Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Detalles del Usuario"
      >
        {selectedUser && <UserDetails user={selectedUser} />}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirmar Eliminación"
      >
        {selectedUser && (
          <div className="space-y-4">
            <p className="text-gray-700">
              ¿Estás seguro de que deseas eliminar al usuario{' '}
              <strong>
                {selectedUser.nombre} {selectedUser.apellido}
              </strong>
              ? Esta acción no se puede deshacer.
            </p>
            <div className="flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={() => setIsDeleteModalOpen(false)}
              >
                Cancelar
              </Button>
              <Button
                variant="danger"
                onClick={confirmDeleteUser}
                loading={loading}
              >
                Eliminar
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
