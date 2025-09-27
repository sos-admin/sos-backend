import { createLogger, format, transports } from 'winston';
import winston, { AbstractConfigSet } from 'winston/lib/winston/config';
import DailyRotateFile from 'winston-daily-rotate-file';

import SECRETS from '../constants/config/secrets';

const customLevels: AbstractConfigSet = {
  levels: {
    critical: 0,
    error: 1,
    warn: 2,
    info: 3,
    debug: 4
  },
  colors: {
    critical: 'red',
    error: 'red',
    warn: 'yellow',
    info: 'green',
    debug: 'blue'
  }
};

winston.addColors(customLevels.colors);

const timeZone = SECRETS.ENVIRONMENT === 'production' ? new Date().toUTCString() : new Date().toLocaleString();

const logger = createLogger({
  levels: customLevels.levels,
  level: 'debug',
  format: format.combine(format.timestamp({ format: timeZone })),
  transports: [
    new DailyRotateFile({
      filename: `${__dirname}/../../logs/nudge-server-%DATE%.log`,
      datePattern: 'DD-MM-YYYY',
      zippedArchive: true,
      maxSize: '20m',
      maxFiles: '14d',
      format: format.combine(format.json(), format.prettyPrint())
    }),
    new transports.Console({
      format: format.combine(
        format.colorize({ all: true }),
        format.timestamp({ format: timeZone }),
        format.align(),
        // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
        format.printf(({ timestamp, level, message }) => `${timestamp} ${level}: ${message}`)
      )
    })
  ]
});

export default logger;
