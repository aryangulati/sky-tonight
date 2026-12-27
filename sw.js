self.addEventListener('push',event=>{
  let data={title:'SkyTonight',body:'Your best sky minute is coming.',url:'./'};
  try{data={...data,...event.data.json()}}catch(e){if(event.data)data.body=event.data.text()}
  event.waitUntil(self.registration.showNotification(data.title,{body:data.body,icon:'icon.svg',badge:'icon.svg',data:{url:data.url}}));
});
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data?.url||'./'));
});
