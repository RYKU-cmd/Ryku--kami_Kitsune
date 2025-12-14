// Simulated vulnerability scanner for testing
export const analyzeVulnerabilities = async (host) => {
  console.log(`Mock scanning host: ${host}`);

  // Simulated response
  return [
    {
      cveId: 'CVE-2025-1234',
      score: 9.8,
      severity: 'CRITICAL',
      description: 'Remote code execution vulnerability in test service'
    },
    {
      cveId: 'CVE-2025-5678',
      score: 7.5,
      severity: 'HIGH',
      description: 'Privilege escalation vulnerability in test software'
    }
  ];
};
