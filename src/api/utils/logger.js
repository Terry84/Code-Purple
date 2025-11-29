import fs from 'fs';
import path from 'path';

const LOG_FILE_PATH = path.resolve(process.cwd(), 'logs', 'app.log');

const ensureLogFile = () => {
  const dir = path.dirname(LOG_FILE_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(LOG_FILE_PATH)) {
    fs.writeFileSync(LOG_FILE_PATH, '', 'utf8');
  }
};

const writeLog = (level, message) => {
  ensureLogFile();
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] [${level.toUpperCase()}] ${message}\n`;
  fs.appendFileSync(LOG_FILE_PATH, logMessage, 'utf8');
};

const logger = {
  info: (msg) => {
    console.info(`[INFO] ${msg}`);
    writeLog('info', msg);
  },
  warn: (msg) => {
    console.warn(`[WARN] ${msg}`);
    writeLog('warn', msg);
  },
  error: (msg) => {
    console.error(`[ERROR] ${msg}`);
    writeLog('error', msg);
  },
};

export default logger;
