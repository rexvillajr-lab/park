const toAssetUrl = (path) => {
  if (!path) {
    return path;
  }

  if (path.startsWith("blob:") || path.startsWith("http")) {
    return path;
  }

  return path;
};

export default toAssetUrl;
