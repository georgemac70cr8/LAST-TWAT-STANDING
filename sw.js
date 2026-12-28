// Shows reminder alerts and opens the reminder screen when one is tapped.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{
 let d={}; try{d=e.data.json()}catch{/* use the defaults */}
 e.waitUntil(self.registration.showNotification(d.title||"Last Twat Standing",{body:d.body||"Some players still have to pick.",icon:"/icon-192.png",tag:"lts-reminder",renotify:true,data:{url:d.url||"/#remind"}}));
});
self.addEventListener("notificationclick",e=>{
 e.notification.close();
 e.waitUntil(self.clients.openWindow(e.notification.data?.url||"/#remind"));
});
