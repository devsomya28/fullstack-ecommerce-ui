function SkeletonLoader({ type = 'card', count = 1 }) {
  const renderCardSkeleton = () => (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden animate-pulse">
      <div className="aspect-square bg-gray-200 dark:bg-gray-700" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
        <div className="flex justify-between items-center">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-20" />
          <div className="h-10 w-10 bg-gray-200 dark:bg-gray-700 rounded-lg" />
        </div>
      </div>
    </div>
  )

  const renderDetailSkeleton = () => (
    <div className="grid md:grid-cols-2 gap-8 animate-pulse">
      <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-xl" />
      <div className="space-y-4">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3" />
        </div>
        <div className="flex gap-4 pt-4">
          <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-lg w-32" />
          <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-lg flex-1" />
        </div>
      </div>
    </div>
  )

  const renderCartSkeleton = () => (
    <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl animate-pulse">
      <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-lg" />
      <div className="flex-1 space-y-2">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
      </div>
      <div className="flex gap-2">
        <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded" />
        <div className="w-10 h-8 bg-gray-200 dark:bg-gray-700 rounded" />
        <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded" />
      </div>
    </div>
  )

  const skeletons = {
    card: renderCardSkeleton,
    detail: renderDetailSkeleton,
    cart: renderCartSkeleton,
  }

  const renderSkeleton = skeletons[type] || renderCardSkeleton

  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index}>{renderSkeleton()}</div>
      ))}
    </>
  )
}

export default SkeletonLoader
