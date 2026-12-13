function Photo({
  image,
  className = "",
  loading = "lazy",
  fetchPriority,
  sizes = "(max-width: 720px) 100vw, 50vw",
  onLoad,
  onError,
}) {
  return (
    <img
      className={className}
      src={image.src}
      alt={image.alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      sizes={sizes}
      onLoad={onLoad}
      onError={onError}
    />
  );
}

export default Photo;
