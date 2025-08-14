module.exports = function calculateEarningAllocation(order, policyConfig) {
  const domainShare = policyConfig?.domainShare ?? 0.1;
  const authorShare = 1 - domainShare;
  return {
    authorAmount: order.price * authorShare,
    domainAmount: order.price * domainShare,
  };
};
