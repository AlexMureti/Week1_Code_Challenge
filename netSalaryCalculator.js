// challenge3.js
// Simplified Net Salary Calculator (Kenya 2025)

// PAYE calculator (progressive but simplified)
function calcPAYE(income) {
  let tax = 0;

  if (income <= 24000) {
    tax = income * 0.1;
  } else if (income <= 32333) {
    tax = (24000 * 0.1) + ((income - 24000) * 0.25);
  } else {
    tax = (24000 * 0.1) + (8333 * 0.25) + ((income - 32333) * 0.3);
  }

  // Apply personal relief (2,400)
  tax -= 2400;
  if (tax < 0) tax = 0;

  return tax;
}

function netSalaryCalculator(basicSalary, benefits) {
  const gross = basicSalary + benefits;

  // Deductions
  const nssf = gross * 0.06;        // 6% flat
  const shif = gross * 0.0275;      // 2.75%
  const housing = gross * 0.015;    // 1.5%

  // Taxable pay
  const taxable = gross - (nssf + shif + housing);

  // PAYE
  const paye = calcPAYE(taxable);

  // Net salary
  const net = gross - (nssf + shif + housing + paye);

  return {
    Gross: gross,
    Taxable: taxable,
    PAYE: paye,
    NSSF: nssf,
    SHIF: shif,
    HousingLevy: housing,
    Net: net
  };
}

// Example run
console.log(netSalaryCalculator(50000, 10000));
