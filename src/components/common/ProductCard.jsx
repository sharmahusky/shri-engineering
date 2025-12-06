const ProductCard = ({
  image,
  icon,
  title,
  description,
  highlight,
  learnMoreLink = "#",
  className = ""
}) => {
  return (
    <div className={`rounded-lg border border-border-light bg-white shadow-card overflow-hidden group transform hover:-translate-y-1 transition-all duration-300 ${className}`}>
      {image ? (
        <div className="bg-secondary-100 p-4 h-56 flex items-center justify-center">
          <img
            alt={title}
            className="max-h-full object-contain"
            src={image}
            loading="lazy"
          />
        </div>
      ) : icon ? (
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-50 text-primary-500 mb-4 mt-6">
          <span className="material-icons-outlined text-3xl">{icon}</span>
        </div>
      ) : null}
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-secondary-800 mb-2">
          {title}
        </h3>
        <p className="text-secondary-600 text-sm mb-4">
          {description}
        </p>
        {highlight && (
          <p className="text-sm text-secondary-500 mb-4">{highlight}</p>
        )}
        <a
          className="inline-flex items-center text-primary-500 font-semibold group-hover:underline"
          href={learnMoreLink}
        >
          View Details
          <span className="material-icons text-lg ml-1 transform group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </a>
      </div>
    </div>
  );
};

export default ProductCard;
