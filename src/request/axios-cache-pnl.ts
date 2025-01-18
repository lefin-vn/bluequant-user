import Axios from 'axios';
import { setupCache } from 'axios-cache-interceptor';

const instance = Axios.create();

export const axiosCachePnl = setupCache(instance, {
  ttl: 1000 * 60 * 15,
  methods: ['get'],
  cachePredicate: {
    statusCheck: (status) => status === 200,
  },
});
