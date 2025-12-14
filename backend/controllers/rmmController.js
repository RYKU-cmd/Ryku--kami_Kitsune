import { analyzeVulnerabilities } from '../ai/rmmAI.js';

export const scanAndReport = async (req, res) => {
  try {
    const { host } = req.body;
    if (!host) return res.status(400).json({ error: 'Host is required' });

    console.log(`Starting automated RMM scan for host: ${host}`);

    // Step 1: Scan host and fetch vulnerabilities
    const vulns = await analyzeVulnerabilities(host);

    // Step 2: Generate report summary
    const report = vulns.map(v
