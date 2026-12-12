const SHAPE_CLASSES = {
  text: 'h-3.5 w-full rounded',
  title: 'h-5 w-2/3 rounded-md',
  avatar: 'h-10 w-10 rounded-full shrink-0',
  thumbnail: 'h-12 w-12 rounded-lg shrink-0',
  card: 'h-28 w-full rounded-xl',
  button: 'h-9 w-24 rounded-lg',
};

export default function Skeleton({
  variant = 'text',
  className = '',
  ...props
}) {
  const shapeClass = SHAPE_CLASSES[variant] || SHAPE_CLASSES.text;

  return (
    <div
      aria-hidden="true"
      className={`animate-pulse bg-slate-200/80 ${shapeClass} ${className}`}
      {...props}
    />
  );
}

Skeleton.Grid = function SkeletonGrid({
  count = 6,
  columns = 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  cardClassName = '',
  withImage = true,
}) {
  return (
    <div className={`grid gap-2.5 ${columns}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={`flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-2.5 ${cardClassName}`}
        >
          {withImage && <Skeleton variant="thumbnail" />}
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-3.5 w-3/4" />
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-3.5 w-1/4" />
          </div>
        </div>
      ))}
    </div>
  );
};