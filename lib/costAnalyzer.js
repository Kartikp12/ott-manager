export function analyzeSubscriptions(subscriptions) {
    let currentMonthlySpend = 0;
    let optimizedMonthlySpend = 0;
  
    const recommendations = [];
  
    subscriptions.forEach((sub) => {
      currentMonthlySpend += sub.monthlyCost;
  
      if (sub.usage === "Low") {
        optimizedMonthlySpend += sub.monthlyCost * 0.5;
        recommendations.push(
          `Consider downgrading or sharing ${sub.name} (${sub.plan})`
        );
      } else {
        optimizedMonthlySpend += sub.monthlyCost;
      }
    });
  
    const savings = currentMonthlySpend - optimizedMonthlySpend;
    const savingsPercent =
      currentMonthlySpend > 0
        ? Math.round((savings / currentMonthlySpend) * 100)
        : 0;
  
    return {
      currentMonthlySpend,
      optimizedMonthlySpend,
      savings,
      savingsPercent,
      recommendations,
    };
  }
  