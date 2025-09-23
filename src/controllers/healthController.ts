import { Request, Response } from 'express';

const healthController = {
  check: (req: Request, res: Response) => {
    res.json({ status: 'ok', requestId: req.headers['x-request-id'] });
  },
};

export default healthController;
