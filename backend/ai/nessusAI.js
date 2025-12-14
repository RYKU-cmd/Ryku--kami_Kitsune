import axios from 'axios';

const NESSUS_URL = process.env.NESSUS_URL; // e.g., https://localhost:8834
const NESSUS_API_KEY = process.env.NESSUS_API_KEY;

export const scanHostForVulns = async (host) => {
  try {
    // Example: Launch scan (assuming scan policy is pre-created)
    const scanResponse = await axios.post(`${NESSUS_URL}/scans`, {
      targets: host,
      policy_id: process.env.NESSUS_POLICY_ID,
      name: `AutoScan-${host}-${Date.now()}`,
    }, {
      headers: {
        'X-ApiKeys': `accessKey=${NESSUS_API_KEY}`,
        'Content-Type': 'application/json',
      },
      httpsAgent: new (await import('https')).Agent({ rejectUnauthorized: false })
    });

    const scanId = scanResponse.data.scan.id;
    console.log(`Nessus scan started for ${host}, scan ID: ${scanId}`);

    // Wait and fetch results (simplified, in real case use async polling)
    const reportResponse = await axios.get(`${NESSUS_URL}/scans/${scanId}`, {
      headers: {
        'X-ApiKeys': `accessKey=${NESSUS_API_KEY}`,
      },
      httpsAgent: new (await import('https')).Agent({ rejectUnauthorized: false })
    });

    const vulns = reportResponse.data.vulnerabilities || [];
    return vulns.map(v => ({
      plugin_name: v.plugin_name,
      severity: v.severity,
      cve: v.cve,
      description: v.description,
    }));
  } catch (err) {
    console.error('Nessus scan error:', err.message);
    return [];
  }
};
