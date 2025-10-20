const { exec } = require('child_process');

export default function handler(req, res) {
  if (req.method === 'POST') {
    exec('python ./script.py', (error, stdout, stderr) => {
      if (error) {
        console.error(`Error executing Python: ${error}`);
        return res.status(500).json({ error: 'Failed to run Python script' });
      }
      if (stderr) {
        console.error(`Python stderr: ${stderr}`);
        return res.status(500).json({ error: 'Python script error' });
      }
      res.status(200).json({ output: stdout });
    });
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}