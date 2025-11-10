import './Skeleton.css'

interface SkeletonProps {
  width?: string | number
  height?: string | number
  borderRadius?: string | number
  className?: string
}

export function Skeleton({ width, height, borderRadius, className = '' }: SkeletonProps) {
  const style = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
    borderRadius: typeof borderRadius === 'number' ? `${borderRadius}px` : borderRadius
  }

  return <div className={`skeleton ${className}`} style={style} />
}

export function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-card-icon">
        <Skeleton width={48} height={48} borderRadius={12} />
      </div>
      <div className="skeleton-card-content">
        <Skeleton width="60%" height={20} borderRadius={4} />
        <Skeleton width="40%" height={16} borderRadius={4} />
      </div>
    </div>
  )
}
