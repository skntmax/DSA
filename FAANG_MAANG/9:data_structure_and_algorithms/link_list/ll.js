


class NewNode{
    data; next 
    constructor(data) {
        this.data = data
        this.head =  null
    }
}

class linkedList  {

    data; head=null 
    
    constructor(data) {
        this.data = data
        this.head =  null 
    }

    append(data) { 
       let newNode =new NewNode(data)
        if (this.head == null) {
            this.head = newNode
        }   

        let tmp = this.head
        while (tmp.next != null) {
            tmp = tmp.next
        }
        tmp.next = newNode
        return this 
    }

    prepend() {
         
      }
     
    pop() {
         
    }

    
}


let ele1 = new linkedList()
ele1.append(2)
console.log(ele1);