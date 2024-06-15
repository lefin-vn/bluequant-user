// https:your-site.com/api/revalidate?secret=<token>&type=?

import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.query.secret !== process.env.MY_SECRET_TOKEN) {
    return res.status(401).json({ message: 'INVALID TOKEN' });
  }

  await res.revalidate('path');

  return res.json({ revalidated: true });
}
