// The Factory Method Pattern is a creational design pattern that provides an interface for creating objects but allows subclasses or factory implementations to decide which concrete object should be created.

// In simple words:
// Instead of creating objects directly using new, we delegate object creation to a factor

// Example : 
// - Email notifications
// - SMS notifications
// - Push notifications

// Without a Factory Method, you might write:

// if (type === "email") {
//     notification = new EmailNotification();
// } else if (type === "sms") {
//     notification = new SMSNotification();
// } else if (type === "push") {
//     notification = new PushNotification();
// }

class EmailNotification {
    send(message) {
        console.log("Email:", message);
    }
}
class SMSNotification {
    send(message) {
        console.log("SMS:", message);
    }
}


class PushNotification {
    send(message) {
        console.log("Push:", message);
    }
}


class NotificationFactory {
    static createNotification(type) {
        switch (type) {
            case "email":
                return new EmailNotification();

            case "sms":
                return new SMSNotification();

            case "push":
                return new PushNotification();

            default:
                throw new Error("Invalid notification type");
        }
    }
}

let  emaiNot = NotificationFactory.createNotification("email")
let  smsNot =  NotificationFactory.createNotification("sms")
let pushNot =  NotificationFactory.createNotification("push")

emaiNot.send("email sent ")
smsNot.send("sms sent ")
pushNot.send("push notification sent ")