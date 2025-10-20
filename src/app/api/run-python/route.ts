import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export async function POST() {
  try {
    const { stdout, stderr } = await execAsync('python ./script.py'); // Adjust path if needed
    if (stderr) {
      console.error(`Python stderr: ${stderr}`);
      return NextResponse.json({ error: 'Python script error' }, { status: 500 });
    }
    return NextResponse.json({ output: stdout }, { status: 200 });
  } catch (error) {
    console.error(`Error executing Python: ${error}`);
    return NextResponse.json({ error: 'Failed to run Python script' }, { status: 500 });
  }
}