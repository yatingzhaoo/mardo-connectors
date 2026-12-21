import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { pathToFileURL } from 'node:url';
import { readingAction } from './link.mjs';

export async function openDocument(id, run = promisify(execFile), platform = process.platform) {
  if (typeof id !== 'string' || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id)) {
    throw new Error('Expected a Mardo document ID.');
  }
  const { url } = readingAction({ document_id: id }, { read: true, canOpen: true });
  const command = { darwin: '/usr/bin/open', linux: 'xdg-open', win32: 'rundll32.exe' }[platform];
  if (!command) throw new Error('Open the link in your browser.');
  await run(command, platform === 'win32' ? ['url.dll,FileProtocolHandler', url] : [url]);
  return url;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  openDocument(process.argv[2]).then(url => console.log('Requested browser open:', url))
    .catch(() => { console.error('Could not open Mardo. Use the reading link.'); process.exitCode = 1; });
}
