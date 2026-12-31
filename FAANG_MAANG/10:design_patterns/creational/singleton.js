// The Singleton Design Pattern is a creational design pattern that ensures a class has only one instance throughout the application and provides a global access point to that instance.

// 1. Real-world examples
// Consider these scenarios:
// - Database Connection: Maintain a single shared database connection manager.
// - Logger: Maintain one centralized logging instance.
// - Configuration Manager: Load application configuration once.
// - Cache Manager: Maintain a shared cache instance.


class  Singleton{
    static instance = null;

    constructor(dbConn) {
        if (Singleton.instance) 
            return Singleton.instance
        
        this.dbConn = dbConn; 
        Singleton.instance = this;
    }

   getDbInstance() {
        return this.dbConn;
    }

    
}

let dbConn1 = new Singleton({db:"config1"})
let dbConn2 = new Singleton({db:"config2"})


console.log(dbConn1 , dbConn2);
console.log(dbConn1==dbConn2);