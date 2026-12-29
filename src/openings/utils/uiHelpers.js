export const getReputationBadgeStyle = (reputation) => {
  if (!reputation) return 'bg-stone-800 text-stone-300 border-stone-700';
  const lower = reputation.toLowerCase();
  if (lower.includes('stark fragwürdig') || lower.includes('widerlegt')) {
    return 'bg-red-950/70 text-red-300 border-red-700/70';
  }
  if (lower.includes('fragwürdig') || lower.includes('zweifelhaft') || lower.includes('riskant')) {
    return 'bg-amber-950/70 text-amber-300 border-amber-700/70';
  }
  if (lower.includes('offbeat') || lower.includes('passiv') || lower.includes('überraschung')) {
    return 'bg-purple-950/70 text-purple-300 border-purple-700/70';
  }
  return 'bg-emerald-950/70 text-emerald-300 border-emerald-700/70';
};

export const formatEngineEval = (engineResult, fallback = '…') => {
  if (!engineResult) return fallback;
  if (engineResult.mateIn !== null) {
    return `M${Math.abs(engineResult.mateIn)}`;
  }
  const val = engineResult.evalScore;
  return `${val > 0 ? '+' : ''}${val.toFixed(1)}`;
};

export const getEvalWhitePercent = (engineResult) => {
  if (!engineResult) return 50;
  if (engineResult.mateIn !== null) return engineResult.mateIn >= 0 ? 100 : 0;
  const clamped = Math.max(-8, Math.min(8, engineResult.evalScore));
  return Math.round(50 + (clamped / 8) * 46);
};
