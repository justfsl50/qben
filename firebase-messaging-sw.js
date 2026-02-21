importScripts("https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js");

firebase.initializeApp({
    apiKey: "AIzaSyB1SrzJAYnVo0w_Qo5BDvUNDpu7J6f-SPc",
    authDomain: "qbenapp-86b5e.firebaseapp.com",
    projectId: "qbenapp-86b5e",
    storageBucket: "qbenapp-86b5e.firebasestorage.app",
    messagingSenderId: "1065175094796",
    appId: "1:1065175094796:web:4f6af89532eeb5f1ad8029",
    databaseURL: "https://qbenapp-86b5e.firebaseio.com",
});

const messaging = firebase.messaging();

messaging.setBackgroundMessageHandler(function (payload) {
    const promiseChain = clients
        .matchAll({
            type: "window",
            includeUncontrolled: true
        })
        .then(windowClients => {
            for (let i = 0; i < windowClients.length; i++) {
                const windowClient = windowClients[i];
                windowClient.postMessage(payload);
            }
        })
        .then(() => {
            const title = payload.notification.title;
            const options = {
                body: payload.notification.score
              };
            return registration.showNotification(title, options);
        });
    return promiseChain;
});
self.addEventListener('notificationclick', function (event) {
    console.log('notification received: ', event)
});