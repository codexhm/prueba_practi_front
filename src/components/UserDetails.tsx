/**
 * User details component
 */

import type { User } from '../types';

/**
 * User details props
 */
interface UserDetailsProps {
  user: User;
}

/**
 * User details component
 */
export function UserDetails({ user }: UserDetailsProps) {
  return (
    <div className="space-y-6">
      {/* User Avatar */}
      <div className="flex items-center space-x-4">
        <div className="h-16 w-16 rounded-full bg-blue-500 flex items-center justify-center">
          <span className="text-white font-medium text-xl">
            {user.nombre.charAt(0).toUpperCase()}
            {user.apellido.charAt(0).toUpperCase()}
          </span>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            {user.nombre} {user.apellido}
          </h3>
          <p className="text-gray-500">{user.email}</p>
        </div>
      </div>

      {/* User Information */}
      <div className="border-t border-gray-200 pt-6">
        <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-medium text-gray-500">ID de Usuario</dt>
            <dd className="mt-1 text-sm text-gray-900 font-mono">{user.id}</dd>
          </div>

          <div>
            <dt className="text-sm font-medium text-gray-500">Estado</dt>
            <dd className="mt-1">
              <span
                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  user.isActive
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {user.isActive ? 'Activo' : 'Inactivo'}
              </span>
            </dd>
          </div>

          <div>
            <dt className="text-sm font-medium text-gray-500">Fecha de Registro</dt>
            <dd className="mt-1 text-sm text-gray-900">
              {new Date(user.createdAt).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </dd>
          </div>

          <div>
            <dt className="text-sm font-medium text-gray-500">Última Actualización</dt>
            <dd className="mt-1 text-sm text-gray-900">
              {new Date(user.updatedAt).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </dd>
          </div>

          <div className="sm:col-span-2">
            <dt className="text-sm font-medium text-gray-500">Nombre Completo</dt>
            <dd className="mt-1 text-sm text-gray-900">
              {user.nombre} {user.apellido}
            </dd>
          </div>

          <div className="sm:col-span-2">
            <dt className="text-sm font-medium text-gray-500">Correo Electrónico</dt>
            <dd className="mt-1 text-sm text-gray-900">
              <a
                href={`mailto:${user.email}`}
                className="text-blue-600 hover:text-blue-800"
              >
                {user.email}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
