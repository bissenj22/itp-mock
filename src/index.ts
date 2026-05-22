import { Hono } from 'hono';
import { cors } from 'hono/cors';

const app = new Hono();
app.use(
  '*',
  cors({
    origin: '*',
    allowHeaders: ['*'],
    allowMethods: ['POST', 'GET', 'OPTIONS'],
    exposeHeaders: ['*'],
    maxAge: 600,
    credentials: true,
  }),
);

app.get('/', (c) => {
  return c.text('Hello World!');
});

app.post('/links/project', async (c) => {
  const body = await c.req.json();
  /**
   * Request JSON has the shape:
   * {
   *  "location": { "environment": "UU" },
   *  "project_number": "TEST",
   *  "order_number": "100000",
   *  "project_name": "Create Plan 1",
   *  "currency": "GBP",
   *  "asSoldRevenue": 0.0,
   *  "items": [
   *    {"item_number": "MSN100000", "location": { "environment": "FF", "warehouse": "101" }, "currency": "USD", "asSoldRevenue": 0.0 },
   *    {"item_number": "MSN500000", "location": { "environment": "UU", "warehouse": "520" }, "currency": "GBP", "asSoldRevenue": 0.0 }
   *  ]
   * }
   */

  /**
   * Return JSON has the shape (superfluous fields removed):
   * {
   *  ...,
   *  "url": "https://localhost/itp",
   *  "linkType": "create | edit",
   * "items": [
   *  {
   *    "itemNumber": "xxxxxxxxx",
   *    "linkType": "create | edit",
   *    "url": "https://localhost/itp",
   *    ...
   *  },
   *  {
   *    "itemNumber": "xxxxxxxxx",
   *    "linkType": "create | edit",
   *    "url": "https://localhost/itp",
   *    ...
   *  }
   * ],
   * }
   */
  const payload = {
    url: 'https://localhost/itp?project_number=' + body.project_number,
    linkType: 'create',
    items: Array<{ itemNumber: string; linkType: string; url: string }>(),
  };

  body.items.forEach((item: any, i: number) => {
    const linkType = i === 0 ? 'create' : 'edit';
    payload.items.push({
      itemNumber: item.item_number,
      linkType,
      url: 'https://localhost/itp?item_number=' + item.item_number,
    });
  });
  return c.json(payload);
});

export default {
  fetch: app.fetch,
  port: process.env.PORT || 3000,
};
