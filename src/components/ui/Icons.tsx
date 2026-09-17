/**
 * Icon components using Phosphor Icons
 */

import {
  UploadSimple,
  DownloadSimple,
  FileText,
  X,
  CheckCircle,
  XCircle,
  CircleNotch,
  Shield,
  Trash,
  ArrowCounterClockwise,
  Eye,
  Warning,
  Info,
  House,
  MagnifyingGlass,
  ArrowLeft,
} from '@phosphor-icons/react'

interface IconProps {
  size?: number
  weight?: 'thin' | 'light' | 'regular' | 'bold' | 'fill' | 'duotone'
  className?: string
  'aria-hidden'?: boolean
}

function createIconComponent(Icon: React.ComponentType<any>) {
  return function IconWrapper({ size = 24, weight = 'regular', className = '', 'aria-hidden': ariaHidden, ...props }: IconProps) {
    return <Icon size={size} weight={weight} className={className} aria-hidden={ariaHidden} {...props} />
  }
}

export const UploadIcon = createIconComponent(UploadSimple)
export const DownloadIcon = createIconComponent(DownloadSimple)
export const FileIcon = createIconComponent(FileText)
export const CloseIcon = createIconComponent(X)
export const SuccessIcon = createIconComponent(CheckCircle)
export const ErrorIcon = createIconComponent(XCircle)
export const LoadingIcon = createIconComponent(CircleNotch)
export const ShieldIcon = createIconComponent(Shield)
export const TrashIcon = createIconComponent(Trash)
export const RetryIcon = createIconComponent(ArrowCounterClockwise)
export const EyeIcon = createIconComponent(Eye)
export const WarningIcon = createIconComponent(Warning)
export const InfoIcon = createIconComponent(Info)
export const HomeIcon = createIconComponent(House)
export const SearchIcon = createIconComponent(MagnifyingGlass)
export const ArrowLeftIcon = createIconComponent(ArrowLeft)