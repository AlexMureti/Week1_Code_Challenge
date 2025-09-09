// challenge3.js
// Net Salary Calculator (Kenya 2025)

// Function to calculate PAYE using tax bands
function calculatePAYE(taxablePay) {
  let tax = 0;

  if (taxablePay > 0) {
    // First 24,000 taxed at 10%
    let band1 = Math.min(taxablePay, 24000);
    tax += band1 * 0.10;
  }

  if (taxablePay > 24000) {
    // Next 8,333 taxed at 25%
    let band2 = Math.min(taxablePay - 24000, 8333);
    tax += band2 * 0.25;
  }

  if (taxablePay > 32333) {
    // Next 467,667 taxed at 30%
    let band3 = Math.min(taxablePay - 32333, 467667);
    tax += band3 * 0.30;
  }

  if (taxablePay > 500000) {
    // Next 300,000 taxed at 32.5%
    let band4 = Math.min(taxablePay - 500000, 300000);
    tax += band4 * 0.325;
  }

  if (taxablePay > 800000) {
    // Anything above 800,000 taxed at 35%
    let band5 = taxablePay - 800000;
    tax += band5 * 0.35;
  }

  // Apply personal relief (Ksh 2,400)
  tax = tax - 2400;
  return tax < 0 ? 0 : tax;
}

// Main Net Salary Calculator
function netSalaryCalculator(basicSalary, benefits) {
  const grossSalary = basicSalary + benefits;

  // Statutory deductions
  const nssf = grossSalary * 0.06;      // 6% NSSF
  const shif = grossSalary * 0.0275;    // 2.75% SHIF
  const housingLevy = grossSalary * 0.015; // 1.5% Housing Levy

  // Taxable pay (after deductible contributions)
  const taxablePay = grossSalary - (nssf + shif + housingLevy);

  // PAYE tax
  const paye = calculatePAYE(taxablePay);

  // Net Salary
  const netSalary = grossSalary - (paye + nssf + shif + housingLevy);

  // Return results in a neat object
  return {
    Gross_Salary: grossSalary,
    Taxable_Pay: taxablePay,
    PAYE: paye,
    NSSF: nssf,
    SHIF: shif,
    Housing_Levy: housingLevy,
    Net_Salary: netSalary
  };
}

// Example run
console.log(netSalaryCalculator(50000, 10000));
