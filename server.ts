import { execFile } from 'child_process';
import express from 'express';
import fs from 'fs';
import http from 'http';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { validateEnquiryInput } from './src/utils/enquiry.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, '.data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const PORTFOLIO_FILE = path.join(DATA_DIR, 'portfolio-state.json');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJsonFile(filePath: string, data: unknown) {
  ensureDataDir();
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

export interface StoredEnquiry {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  projectLocation: string;
  projectType: string;
  description: string;
  budget?: string;
  submittedAt: string;
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.use(express.json({ limit: '12mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'mega-ej-construction' });
  });

  app.post('/api/enquiries', (req, res) => {
    const payload = req.body ?? {};
    const validation = validateEnquiryInput(payload);

    if (!validation.valid) {
      res.status(400).json({
        ok: false,
        errors: validation.errors,
        message: 'Please correct the highlighted fields before submitting.',
      });
      return;
    }

    const existing = readJsonFile<StoredEnquiry[]>(ENQUIRIES_FILE, []);
    const referenceId = `MEJ-${new Date().getFullYear()}-${String(existing.length + 1).padStart(4, '0')}`;

    const entry: StoredEnquiry = {
      id: referenceId,
      fullName: String(payload.fullName).trim(),
      phone: String(payload.phone).trim(),
      email: String(payload.email).trim(),
      projectLocation: String(payload.projectLocation).trim(),
      projectType: String(payload.projectType).trim(),
      description: String(payload.description).trim(),
      budget: payload.budget ? String(payload.budget).trim() : '',
      submittedAt: new Date().toISOString(),
    };

    existing.unshift(entry);
    writeJsonFile(ENQUIRIES_FILE, existing);

    res.status(201).json({
      ok: true,
      referenceId,
      submittedAt: entry.submittedAt,
      recipientEmail: 'Emebradujones800@gmail.com',
      message: 'Your project enquiry has been logged for Emebradu Jones and the MEGA EJ CONSTRUCTION coordination desk.',
    });
  });

  app.get('/api/portfolio-state', (_req, res) => {
    const state = readJsonFile<Record<string, unknown> | null>(PORTFOLIO_FILE, null);
    res.json({ ok: true, state });
  });

  app.put('/api/portfolio-state', (req, res) => {
    const state = req.body;
    if (!state || typeof state !== 'object') {
      res.status(400).json({ ok: false, message: 'Invalid portfolio payload.' });
      return;
    }
    writeJsonFile(PORTFOLIO_FILE, state);
    res.json({ ok: true, updatedAt: new Date().toISOString() });
  });

  app.delete('/api/portfolio-state', (_req, res) => {
    if (fs.existsSync(PORTFOLIO_FILE)) {
      fs.unlinkSync(PORTFOLIO_FILE);
    }
    res.json({ ok: true });
  });

  if (process.env.NODE_ENV !== 'production') {
    app.get('/api/dev-export.zip', (_req, res) => {
      const tmpZip = path.join(os.tmpdir(), `mega-ej-construction-${Date.now()}.zip`);
      const pyScript = [
        'import os, sys, zipfile',
        'root, out_zip = sys.argv[1], sys.argv[2]',
        'skip_dirs = {"node_modules", "dist", "dev-dist", ".data", ".aistudio", ".playwright-cli", ".git"}',
        'with zipfile.ZipFile(out_zip, "w", zipfile.ZIP_DEFLATED) as zf:',
        '    for cur, dirs, files in os.walk(root):',
        '        dirs[:] = [d for d in dirs if d not in skip_dirs]',
        '        for fn in files:',
        '            if fn.startswith(".env") and fn != ".env.example":',
        '                continue',
        '            full = os.path.join(cur, fn)',
        '            rel = os.path.relpath(full, root)',
        '            zf.write(full, rel)',
      ].join('\n');

      execFile('python3', ['-c', pyScript, __dirname, tmpZip], (err) => {
        if (err) {
          res.status(500).json({ ok: false, message: 'Failed to create project archive.' });
          return;
        }
        res.download(tmpZip, 'mega-ej-construction.zip', () => {
          fs.unlink(tmpZip, () => {});
        });
      });
    });

    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`MEGA EJ CONSTRUCTION server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
