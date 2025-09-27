import logger from '../../config/logger';
import SECRETS from '../../constants/config/secrets';

const validateSecrets = () => {
  const missingSecrets: string[] = [];

  Object.keys(SECRETS).forEach(secretKey => {
    if (SECRETS[secretKey as keyof typeof SECRETS] === undefined) {
      missingSecrets.push(secretKey);
    }
  });

  if (missingSecrets.length > 0) {
    logger.error(`❌ Missing required environment secrets: ${missingSecrets.join(', ')}`);
    process.exit(1);
  }
};
export default validateSecrets;
