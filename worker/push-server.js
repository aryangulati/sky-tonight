// SkyTonight push alert server (Cloudflare Worker)
// Secrets required (never commit): VAPID_PRIVATE_KEY, VAPID_SUBJECT, FIREBASE_SERVICE_ACCOUNT_JSON (optional FCM path)
// Client subscriptions are stored in Firestore under users/{uid}.pushSubscription.
// This worker accepts POST /subscribe (store via your API gateway) and POST /send-test with admin bearer token.
// Production sending should read due alerts from Firestore/D1, check ISS/aurora/launch/meteor windows, then send Web Push.
// Deploy: wrangler deploy worker/push-server.js --name skytonight-push
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/health') return Response.json({ok:true,service:'skytonight-push'});
    if (url.pathname === '/vapid-public-key') return Response.json({publicKey: env.VAPID_PUBLIC_KEY || null});
    if (url.pathname === '/send-test' && request.method === 'POST') {
      if (request.headers.get('authorization') !== `Bearer ${env.ADMIN_TOKEN}`) return new Response('Unauthorized',{status:401});
      return Response.json({ok:true,message:'Admin authorized. Wire web-push sender with VAPID secrets to deliver to stored subscriptions.'});
    }
    return new Response('SkyTonight push server. POST /send-test with admin token; GET /health.',{status:200});
  },
  async scheduled(event, env, ctx) {
    // Cron trigger: every 15 minutes check due sky alerts and send push.
    console.log('SkyTonight alert cron', new Date().toISOString());
  }
};
