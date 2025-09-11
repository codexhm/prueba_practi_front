/**
 * User table component
 */

import { PencilIcon, TrashIcon, EyeIcon } from '@heroicons/react/24/outline';
import type { User } from '../types';
import { RolUser } from '../types';
import { Button } from './ui';

/**
 * User table props
 */
interface UserTableProps {
  users: User[];
  loading?: boolean;
  onView: (user: User) => void;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  canManage?: boolean; // Whether user can edit/delete
}

/**
 * User table component
 */
export function UserTable({ users, loading, onView, onEdit, onDelete, canManage = false }: UserTableProps) {
  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-8 bg-gray-200 rounded mb-4"></div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 bg-gray-100 rounded mb-2"></div>
        ))}
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg">No hay usuarios registrados</div>
        <div className="text-gray-400 text-sm mt-2">
          Los usuarios aparecerán aquí una vez que sean creados
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
      <table className="min-w-full divide-y divide-gray-300">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Usuario
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Email
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Rol
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Estado
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Fecha de Registro
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {users.map((user) => (
            <tr 
              key={user.id} 
              className={`hover:bg-gray-50 ${!user.isActive ? 'opacity-60 bg-gray-25' : ''}`}
            >
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                      user.isActive ? 'bg-blue-500' : 'bg-gray-400'
                    }`}>
                      <span className="text-white font-medium text-sm">
                        {user.nombre.charAt(0).toUpperCase()}
                        {user.apellido.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">
                      {user.nombre} {user.apellido}
                    </div>
                    <div className="text-sm text-gray-500">ID: {user.id.slice(-8)}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {user.email}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    user.rolUser === RolUser.ADMIN
                      ? 'bg-purple-100 text-purple-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {user.rolUser === RolUser.ADMIN ? 'Administrador' : 'Usuario'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    user.isActive
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {user.isActive ? 'Activo' : 'Inactivo'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {new Date(user.createdAt).toLocaleDateString('es-ES')}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex justify-end space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onView(user)}
                    title="Ver detalles"
                  >
                    <EyeIcon className="h-4 w-4" />
                  </Button>
                  {canManage && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onEdit(user)}
                      title="Editar usuario"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </Button>
                  )}
                  {canManage && (
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => onDelete(user)}
                      disabled={!user.isActive}
                      title={user.isActive ? "Eliminar usuario" : "No se puede eliminar un usuario inactivo"}
                    >
                      <TrashIcon className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
