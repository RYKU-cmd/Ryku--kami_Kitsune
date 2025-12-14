import axios from 'axios';

export const getCVERisk = async (cveId) => {
  try {
    const url = `https://services.nvd.nist.gov/rest/json/cve/1.0/${cveId}`;
    const response = await axios.get(url);
    const cveItem = response.data.result.CVE_Items[0];

    const cvss = cveItem?.impact?.baseMetricV3?.cvssV3 || {};
    return {
      cveId,
      score: cvss.baseScore || 0,
      severity: cvss.baseSeverity || 'UNKNOWN',
      description: cveItem?.cve?.description?.description_data[0]?.value || '',
    };
  } catch (err) {
    console.error('CVE fetch error:', err.message);
    return null;
  }
};
