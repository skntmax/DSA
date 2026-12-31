class Singleton {

    created = false 
    dbObj = {}
    constructor() {
        if(this.created) return null  
       this.dbObj = "new_obj"
    }

    createConn() {
        if (this.created) return "obj created already"
        this.dbObj = "new_obj"
    }


}

let newSingleton = new Singleton()
newSingleton.createConn()
newSingleton.createConn()


console.log(newSingleton);