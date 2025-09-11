/**
 * Dashboard page component
 */

import { useState } from 'react';
import { PlusIcon, ArrowRightOnRectangleIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../context/AuthContext';
import { useUsers } from '../hooks/useUsers';
import type { User, CreateUserRequest, UpdateUserRequest } from '../types';
import { Button, Card, CardHeader, CardTitle, Modal, ToastContainer } from '../components/ui';
import { useToast } from '../hooks/useToast';
import { UserTable } from '../components/UserTable';
import { UserForm } from '../components/forms/UserForm';
import { UserDetails } from '../components/UserDetails';

/**
 * Dashboard page component
 */
export function Dashboard() {
  const { user, logout, isAdmin, canCreateUsers, canManageUsers, getUserRoleDisplayName } = useAuth();
  const { users, loading, error, createUser, updateUser, deleteUser, refreshUsers, clearError } = useUsers();
  const { toasts, removeToast, warning: showWarning, success: showSuccess } = useToast();
  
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
    if (!canManageUsers()) {
      showWarning(
        'Solo los administradores pueden editar usuarios',
        { title: '⚠️ Acceso denegado' }
      );
      return;
    }
    setSelectedUser(user);
    setIsEditModalOpen(true);
  };

  /**
   * Handle delete user
   */
  const handleDeleteUser = (user: User): void => {
    if (!canManageUsers()) {
      showWarning(
        'Solo los administradores pueden eliminar usuarios',
        { title: '⚠️ Acceso denegado' }
      );
      return;
    }
    
    // Only allow deletion of active users
    if (!user.isActive) {
      showWarning('No se puede eliminar un usuario inactivo');
      return;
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
        showSuccess(`Usuario ${selectedUser.nombre} ${selectedUser.apellido} eliminado exitosamente`);
      }
    }
  };

  /**
   * Handle create user success
   */
  const handleCreateSuccess = (): void => {
    setIsCreateModalOpen(false);
    showSuccess('Usuario creado exitosamente');
  };

  /**
   * Handle edit user success
   */
  const handleEditSuccess = (): void => {
    setIsEditModalOpen(false);
    setSelectedUser(null);
    showSuccess('Usuario actualizado exitosamente');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <div className="mt-1 flex items-center space-x-3">
                <p className="text-sm text-gray-600">
                  Bienvenido, {user?.nombre} {user?.apellido}
                </p>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  isAdmin() 
                    ? 'bg-purple-100 text-purple-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {getUserRoleDisplayName()}
                </span>
              </div>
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
              <div className={`mb-4 border px-4 py-3 rounded ${
                error.statusCode === 403 
                  ? 'bg-orange-50 border-orange-200 text-orange-700'
                  : 'bg-red-50 border-red-200 text-red-700'
              }`}>
                <div className="flex items-start">
                  <div className="flex-1">
                    {error.statusCode === 403 ? (
                      <div>
                        <div className="font-medium">⚠️ Acceso denegado</div>
                        <div className="text-sm mt-1">
                          No tienes permisos suficientes para realizar esta acción. 
                          Solo los administradores pueden {error.message.includes('actualizar') ? 'actualizar' : 
                          error.message.includes('eliminar') ? 'eliminar' : 'gestionar'} usuarios.
                        </div>
                      </div>
                    ) : (
                      error.message
                    )}
                  </div>
                  <button
                    onClick={clearError}
                    className={`ml-2 font-bold ${
                      error.statusCode === 403 ? 'text-orange-600 hover:text-orange-800' : 'text-red-600 hover:text-red-800'
                    }`}
                  >
                    ×
                  </button>
                </div>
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

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
