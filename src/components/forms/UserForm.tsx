/**
 * User form component for create and edit operations
 */

import { useState, useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { User, CreateUserRequest, UpdateUserRequest, ApiError } from '../../types';
import { RolUser } from '../../types';
import { Button, Input } from '../ui';

/**
 * User form validation schema for create
 */
const createUserSchema = z.object({
  nombre: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'El nombre no puede exceder 100 caracteres'),
  apellido: z
    .string()
    .min(2, 'El apellido debe tener al menos 2 caracteres')
    .max(100, 'El apellido no puede exceder 100 caracteres'),
  email: z
    .string()
    .min(1, 'El email es requerido')
    .email('El email debe tener un formato válido')
    .max(255, 'El email no puede exceder 255 caracteres'),
  password: z
    .string()
    .min(1, 'La contraseña es requerida')
    .min(8, 'La contraseña debe tener al menos 8 caracteres')
    .regex(/[A-Z]/, 'La contraseña debe contener al menos una letra mayúscula')
    .regex(/[a-z]/, 'La contraseña debe contener al menos una letra minúscula')
    .regex(/[0-9]/, 'La contraseña debe contener al menos un número')
    .regex(/[^A-Za-z0-9]/, 'La contraseña debe contener al menos un carácter especial'),
  isActive: z.boolean(),
  rolUser: z.nativeEnum(RolUser),
});

/**
 * User form validation schema for update
 */
const updateUserSchema = z.object({
  nombre: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'El nombre no puede exceder 100 caracteres'),
  apellido: z
    .string()
    .min(2, 'El apellido debe tener al menos 2 caracteres')
    .max(100, 'El apellido no puede exceder 100 caracteres'),
  email: z
    .string()
    .min(1, 'El email es requerido')
    .email('El email debe tener un formato válido')
    .max(255, 'El email no puede exceder 255 caracteres'),
  password: z
    .string()
    .optional()
    .refine((val) => {
      if (!val || val.trim() === '') return true; // Empty is ok for updates
      return val.length >= 8;
    }, {
      message: 'La contraseña debe tener al menos 8 caracteres'
    })
    .refine((val) => {
      if (!val || val.trim() === '') return true;
      return /[A-Z]/.test(val);
    }, {
      message: 'La contraseña debe contener al menos una letra mayúscula'
    })
    .refine((val) => {
      if (!val || val.trim() === '') return true;
      return /[a-z]/.test(val);
    }, {
      message: 'La contraseña debe contener al menos una letra minúscula'
    })
    .refine((val) => {
      if (!val || val.trim() === '') return true;
      return /[0-9]/.test(val);
    }, {
      message: 'La contraseña debe contener al menos un número'
    })
    .refine((val) => {
      if (!val || val.trim() === '') return true;
      return /[^A-Za-z0-9]/.test(val);
    }, {
      message: 'La contraseña debe contener al menos un carácter especial'
    }),
  isActive: z.boolean(),
  rolUser: z.nativeEnum(RolUser),
});

type CreateUserFormData = z.infer<typeof createUserSchema>;
type UpdateUserFormData = z.infer<typeof updateUserSchema>;
type UserFormData = CreateUserFormData | UpdateUserFormData;

/**
 * Password requirements indicator component
 */
interface PasswordRequirementsProps {
  password: string;
  show: boolean;
}

function PasswordRequirements({ password, show }: PasswordRequirementsProps) {
  if (!show) return null;

  const requirements = [
    { test: (pwd: string) => pwd.length >= 8, text: 'Al menos 8 caracteres' },
    { test: (pwd: string) => /[A-Z]/.test(pwd), text: 'Una letra mayúscula' },
    { test: (pwd: string) => /[a-z]/.test(pwd), text: 'Una letra minúscula' },
    { test: (pwd: string) => /[0-9]/.test(pwd), text: 'Un número' },
    { test: (pwd: string) => /[^A-Za-z0-9]/.test(pwd), text: 'Un carácter especial' },
  ];

  return (
    <div className="mt-2 space-y-1">
      <p className="text-sm text-gray-600">Requisitos de contraseña:</p>
      {requirements.map((req, index) => {
        const isValid = req.test(password);
        return (
          <div key={index} className="flex items-center text-sm">
            <span className={`mr-2 ${isValid ? 'text-green-500' : 'text-red-500'}`}>
              {isValid ? '✓' : '✗'}
            </span>
            <span className={isValid ? 'text-green-700' : 'text-gray-600'}>
              {req.text}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/**
 * User form props
 */
interface UserFormProps {
  user?: User;
  onSubmit: (data: CreateUserRequest | UpdateUserRequest) => Promise<User | null>;
  onSuccess: () => void;
  onCancel: () => void;
  isEdit?: boolean;
}

/**
 * User form component
 */
export function UserForm({ user, onSubmit, onSuccess, onCancel, isEdit = false }: UserFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm<UserFormData>({
    resolver: zodResolver(isEdit ? updateUserSchema : createUserSchema),
    defaultValues: {
      nombre: user?.nombre || '',
      apellido: user?.apellido || '',
      email: user?.email || '',
      password: '',
      isActive: user?.isActive ?? true,
      rolUser: user?.rolUser || RolUser.USER,
    },
  });

  // Watch password field for real-time validation
  const watchedPassword = useWatch({
    control,
    name: 'password',
    defaultValue: '',
  });

  /**
   * Reset form when user changes
   */
  useEffect(() => {
    if (user) {
      reset({
        nombre: user.nombre,
        apellido: user.apellido,
        email: user.email,
        password: '',
        isActive: user.isActive,
        rolUser: user.rolUser,
      });
    }
  }, [user, reset]);

  /**
   * Handle form submission
   */
  const handleFormSubmit = async (data: UserFormData): Promise<void> => {
    try {
      setLoading(true);
      setError('');

      let submitData: CreateUserRequest | UpdateUserRequest;

      if (isEdit) {
        // For updates, only include password if it's provided
        submitData = {
          nombre: data.nombre,
          apellido: data.apellido,
          email: data.email,
          isActive: data.isActive,
          rolUser: data.rolUser,
        } as UpdateUserRequest;

        // Only add password if it's not empty
        if (data.password && data.password.trim() !== '') {
          (submitData as UpdateUserRequest).password = data.password;
        }
      } else {
        // For creation, password is required
        submitData = {
          nombre: data.nombre,
          apellido: data.apellido,
          email: data.email,
          password: data.password!,
          rolUser: data.rolUser,
        } as CreateUserRequest;
      }

      const result = await onSubmit(submitData);
      
      if (result) {
        onSuccess();
      }
    } catch (err) {
      const apiError = err as ApiError;
      
      // Handle specific error messages
      let errorMessage = apiError.message || 'Error al guardar el usuario';
      
      // Check for common validation errors
      if (errorMessage.toLowerCase().includes('password') || 
          errorMessage.toLowerCase().includes('contraseña')) {
        
        // Check for specific password validation errors
        if (errorMessage.toLowerCase().includes('mayúscula') || 
            errorMessage.toLowerCase().includes('uppercase')) {
          errorMessage = 'La contraseña debe contener al menos una letra mayúscula';
        } else if (errorMessage.toLowerCase().includes('minúscula') || 
                   errorMessage.toLowerCase().includes('lowercase')) {
          errorMessage = 'La contraseña debe contener al menos una letra minúscula';
        } else if (errorMessage.toLowerCase().includes('número') || 
                   errorMessage.toLowerCase().includes('digit')) {
          errorMessage = 'La contraseña debe contener al menos un número';
        } else if (errorMessage.toLowerCase().includes('especial') || 
                   errorMessage.toLowerCase().includes('special')) {
          errorMessage = 'La contraseña debe contener al menos un carácter especial';
        } else if (errorMessage.toLowerCase().includes('8') || 
                   errorMessage.toLowerCase().includes('caracteres')) {
          errorMessage = 'La contraseña debe tener al menos 8 caracteres';
        } else {
          errorMessage = 'La contraseña no cumple con los requisitos de seguridad';
        }
        
      } else if (errorMessage.toLowerCase().includes('email')) {
        errorMessage = 'El email ya está en uso por otro usuario';
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          {...register('nombre')}
          label="Nombre"
          placeholder="Juan"
          error={errors.nombre?.message}
        />

        <Input
          {...register('apellido')}
          label="Apellido"
          placeholder="Pérez"
          error={errors.apellido?.message}
        />
      </div>

      <Input
        {...register('email')}
        type="email"
        label="Email"
        placeholder="juan.perez@example.com"
        error={errors.email?.message}
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Rol
        </label>
        <select
          {...register('rolUser')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        >
          <option value={RolUser.USER}>Usuario</option>
          <option value={RolUser.ADMIN}>Administrador</option>
        </select>
        {errors.rolUser && (
          <p className="mt-1 text-sm text-red-600">{errors.rolUser.message}</p>
        )}
      </div>

      {!isEdit && (
        <div>
          <Input
            {...register('password')}
            type="password"
            label="Contraseña"
            placeholder="••••••••"
            error={errors.password?.message}
          />
          <PasswordRequirements 
            password={watchedPassword || ''} 
            show={Boolean(!isEdit && watchedPassword && watchedPassword.length > 0)}
          />
        </div>
      )}

      {isEdit && (
        <div>
          <Input
            {...register('password')}
            type="password"
            label="Nueva Contraseña (opcional)"
            placeholder="••••••••"
            error={errors.password?.message}
            helperText="Opcional. Deja en blanco si no deseas cambiarla"
          />
          <PasswordRequirements 
            password={watchedPassword || ''} 
            show={Boolean(isEdit && watchedPassword && watchedPassword.length > 0)}
          />
        </div>
      )}

      {isEdit && (
        <div className="flex items-center">
          <input
            {...register('isActive')}
            type="checkbox"
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label className="ml-2 block text-sm text-gray-900">
            Usuario activo
          </label>
        </div>
      )}

      <div className="flex justify-end space-x-3 pt-6">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={loading}
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          loading={loading}
        >
          {isEdit ? 'Actualizar' : 'Crear'} Usuario
        </Button>
      </div>
    </form>
  );
}
