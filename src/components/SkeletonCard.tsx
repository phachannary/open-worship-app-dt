const SkeletonCard = () => {
  return (
    <div className="card-skeleton h-100">
      <div className="card-body">
        <div className="skeleton-content skeleton-icon"></div>
        <div className="skeleton-content skeleton-title"></div>
        <div className="skeleton-content skeleton-text"></div>
        <div className="skeleton-content skeleton-text"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
