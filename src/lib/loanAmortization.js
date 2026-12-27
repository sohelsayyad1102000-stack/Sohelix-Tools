/**
 * Fixed-rate amortization using full monthly precision and rounded cumulative
 * totals for the displayed annual rows. Partial years use their actual months.
 */
export function calculateLoanAmortization(principal, annualRate, months) {
  const p = Number(principal);
  const rate = Number(annualRate) / 1200;
  const n = Math.round(Number(months));
  if (!Number.isFinite(p) || p <= 0 || !Number.isFinite(rate) || rate < 0 || !Number.isFinite(n) || n < 1 || n > 360) {
    return { emi: 0, totalInterest: 0, totalPayment: 0, interestPercentage: '0.0', schedule: [] };
  }

  const emi = rate === 0 ? p / n : p * rate / (-Math.expm1(-n * Math.log1p(rate)));
  const schedule = [];
  let balance = p;
  let totalPaid = 0;
  let previousRoundedBalance = Math.round(p);
  let previousRoundedPayment = 0;
  let previousMonth = 0;
  for (let month = 1; month <= n; month++) {
    const interest = balance * rate;
    const principalPaid = month === n ? balance : Math.min(balance, Math.max(0, emi - interest));
    balance = Math.max(0, balance - principalPaid);
    totalPaid += principalPaid + interest;
    if (month % 12 === 0 || month === n) {
      const roundedBalance = Math.round(balance);
      const roundedPayment = Math.round(totalPaid);
      const principalForPeriod = previousRoundedBalance - roundedBalance;
      const interestForPeriod = roundedPayment - previousRoundedPayment - principalForPeriod;
      schedule.push({
        period: Math.ceil(month / 12),
        months: month - previousMonth,
        principal: principalForPeriod,
        interest: interestForPeriod,
        balance: roundedBalance
      });
      previousRoundedBalance = roundedBalance;
      previousRoundedPayment = roundedPayment;
      previousMonth = month;
    }
  }

  const totalPayment = Math.round(totalPaid);
  const totalInterest = totalPayment - Math.round(p);
  return {
    emi: Math.round(emi),
    totalInterest,
    totalPayment,
    interestPercentage: ((totalInterest / totalPayment) * 100).toFixed(1),
    schedule
  };
}
