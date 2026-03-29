function toPagedResult(data, pageNumber, pageSize, totalCount) {
  const totalPages = Math.ceil(totalCount / pageSize) || 1;
  return {
    data,
    pageNumber,
    pageSize,
    totalPages,
    totalCount,
    hasPrevious: pageNumber > 1,
    hasNext: pageNumber < totalPages,
  };
}

module.exports = { toPagedResult };
