import axios from 'axios';

/**
 * Analyze a device by triggering a Nessus scan and fetching CVE details.
 * @param {string} host - IP or hostname of the target.
 * @returns {object} vulnerabilities info
 */
export async function analyzeDevice(host) {
  try {
    // ---- STEP 1: Trigger Nessus Scan ----
    // Example Nessus API credentials
    const NESSUS_URL = process.env.NESSUS_URL;       // e.g., https://localhost:8834
    const NESSUS_API_KEY = process.env.NESSUS_API_KEY; // e.g., your Nessus API key

    // NOTE: Replace this with actual Nessus API calls when you have a server
    // For now, we simulate scan results
    const scanResults = [
      { cve: 'CVE-2023-1234', severity: 'High', description: 'Example remote code execution' },
      { cve: 'CVE-2023-5678', severity: 'Medium', description: 'Example information disclosure' }
    ];

    // ---- STEP 2: Fetch CVE details from NVD ----
    // We can use NVD JSON API: https://nvd.nist.gov/developers/vulnerabilities
    const enrichedResults = await Promise.all(
      scanResults.map(async (vuln) => {
        try {
          const response = await axios.get(
            `https://services.nvd.nist.gov/rest/json/cve/1.0/${vuln.cve}`
          );
          const data = response.data.result.CVE_Items[0].cve.description.description_data[0].value;
          return { ...vuln, details: data };
        } catch (err) {
          // If NVD API fails, just return original info
          return { ...vuln, details: 'No detailed info available' };
        }
      })
    );

    return {
      host,
      vulnerabilities: enrichedResults
    };
  } catch (err) {
    console.error('Error in analyzeDevice:', err);
    throw err;
  }
}
