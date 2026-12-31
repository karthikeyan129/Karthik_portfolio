const serializeError = (value) =>
  value instanceof Error ? { name: value.name, message: value.message } : value;

const log = (level, event, details = {}) => {
  const payload = Object.fromEntries(
    Object.entries(details).map(([key, value]) => [key, serializeError(value)]),
  );
  const method = level === 'error' ? console.error : level === 'warn' ? console.warn : console.info;
  if (level !== 'info' || import.meta.env.DEV) {
    method(`[portfolio] ${event}`, payload);
  }
};

export const logger = {
  info: (event, details) => log('info', event, details),
  warn: (event, details) => log('warn', event, details),
  error: (event, details) => log('error', event, details),
};
