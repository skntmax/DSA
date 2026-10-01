class newDataNode {
     constructor(data) {
        this.data = data
        this.next =null 
     }
}


class LL {
    head  
    next  
    constructor(){
         this.head = null 
         this.next = null 
    }

    add(data) {

        let newNode =  new newDataNode(data)

        if(this.head==null) {
            this.head = newNode 
            return this
        }

        let current =this.head 
        
        while(current.next!==null) {
            current = current.next
         }

         current.next = newNode 
        return this.head 
    }

    revers( ) {
        let prev = null 
        let current = this.head 
            
        while(current!==null) {
            let next =  current.next
            current.next = prev
            prev = current
            current = next   
        }
        
        this.head = prev 
        return this.head 

        
    }

}


let l1 = new LL()
l1.add(10)
l1.add(20)
l1.add(30)
l1.add(40)
console.log(l1);

console.log(l1.revers());