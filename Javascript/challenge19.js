//Listas Ligadas en JS


// LinkedList =  Nodes are in 2 parts (data + address)
  //                        Nodes are in non-consecutive memory locations
  //                        Elements are linked using pointers
            
  //    advantages?
  //    1. Dynamic Data Structure (allocates needed memory while running)
  //    2. Insertion and Deletion of Nodes is easy. O(1) 
  //    3. No/Low memory waste
  
  //    disadvantages?
  //    1. Greater memory usage (additional pointer)
  //    2. No random access of elements (no index [i])
  //    3. Accessing/searching elements is more time consuming. O(n)
  
  //    uses?
  //    1. implement Stacks/Queues
  //    2. GPS navigation
  //    3. music playlist


    //small data set:                                   LinkedList = BAD
    //large data set + lots of searching:               LinkedList = BAD
    //large data set + lots of inserting/deleting:      LinkedList = GOOD 




// Clase Node para representar cada nodo de la lista enlazada

class Node {
    constructor(data) {
        this.data = data; // Almacena el dato del nodo
        this.next = null; // Puntero al siguiente nodo en la lista
    }
}

// Clase List que representa una lista enlazada
class List {
    constructor() {
        this.head = null; // Referencia al primer nodo de la lista
        this.size = 0; // Tamaño actual de la lista
    }

    // Comprueba si la lista está vacía
    isEmpty() {
        return this.head === null;
    }

    // Busca el dato en la posición especificada y lo devuelve
    findDataByPosition(position) {
        let pointer = this.head;
        let counter = 0;

        while (pointer !== null && counter < position) {
            pointer = pointer.next;
            counter++;
        }

        return pointer !== null ? pointer.data : null;
    }

    // Inserta un dato al final de la lista
    insert(data) {
        const nodeToInsert = new Node(data);

        if (this.head === null)
            this.head = nodeToInsert;
        else {
            let temp = this.head;
            while (temp.next !== null)
                temp = temp.next;
            temp.next = nodeToInsert;

        }
        this.size++;
    }

    // Obtiene el tamaño de la lista
    getSize() {
        return this.size;
    }

    // Imprime los elementos de la lista
    print() {
        let temp = this.head;
        while (temp !== null) {
            console.log(temp.data + ", "); // Coma y espacio después de cada elemento
            temp = temp.next;
        }
        console.log("");
    }


    // Convierte la lista en una cadena de texto para su visualización
    toString() {
        let result = "[";
        let temp = this.head;
        while (temp !== null) {
            result += temp.data + ", "; // Coma y espacio después de cada elemento
            temp = temp.next;
        }
        result += "]";
        return result;
    }

    // Inserta un dato al inicio de la lista
    insertToStart(data) {
        const node = new Node(data);
        node.next = this.head;
        this.head = node;
        this.size++;
    }

    // Inserta un dato al final de la lista
    insertToEnd(data) {
        const node = new Node(data);
        if (this.head === null){
            this.head = node;
        }
        else{
            let pointer = this.head;
            while(pointer.next !== null){
                pointer = pointer.next;
            }
            pointer.next= node;
            this.size++;
        }
    }

    // Inserta un dato en una posición específica de la lista
    insertByPosition(n, data) {
        const node = new Node(data);
        if (this.head === null) {
            this.head = node;
            this.size++;
        } else {
            let pointer = this.head;
            let counter = 0;
            while (counter <= n && pointer.next !== null) {
                pointer = pointer.next;
                counter++;
            }
            node.next = pointer.next;
            pointer.next = node;
            this.size++;
        }
    }

    // Elimina el primer elemento de la lista
    removeFirstPosition() {
        if (this.head !== null) {
            const first = this.head;
            this.head = this.head.next;
            first.next = null;
            this.size--;
        }
    }

    // Elimina el último elemento de la lista
    removeLastPosition() {
        if (this.head !== null) {
            if (this.head.next === null) {
                this.head = null;
                this.size--;
            } else {
                let pointer = this.head;
                while (pointer.next.next !== null) {
                    pointer = pointer.next;
                }
                pointer.next = null;
                this.size--;
            }

        }

    }

    // Elimina un elemento en una posición específica de la lista
    removeByPosition(n) {
        if (this.head !== null) {
            if (n === 0) {
                const first = this.head;
                this.head = this.head.next;
                first.next = null;
                this.size--;
            } else if (n < this.size){
                let pointer = this.head;
                let counter = 0;
                while (counter < (n - 1)) {
                    pointer = pointer.next;
                    counter++;
                }
                const temp = pointer.next;
                pointer.next = temp.next;
                temp.next = null;
                this.size--;
            }
        }
    }
    // Elimina un elemento por su valor
    removeByData(data) {
        if (this.head === null) {
            return;
        }
            if (this.head.data === data){
            this.head = this.head.next;
            this.size--;
            return;
        }
        let pointer = this.head;
            while(pointer.next !== null && pointer.next.data !== data){
                pointer = pointer.next;
            }
            if(pointer.next === null){
                return;
            }
            pointer.next = pointer.next.next;
            this.size--;
    }
    // Busca un elemento por su valor y lo devuelve
    find(data) {
        if (this.head === null) {
            return null;
        } else {
            let pointer = this.head;
            while (pointer !== null) {
                if (pointer.data === data) {
                    return pointer;
                }
                pointer = pointer.next;
            }
            return null;
        }
    }
    // Busca un elemento por su posición y lo devuelve
    findByPosition(position) {
        if (this.head === null) {
            return null;
        } else {
            let pointer = this.head;
            let counter = 0;
            while (pointer !== null) {
                if (counter === position) {
                    return pointer;
                }
                counter++;
                pointer = pointer.next;
            }
            return null;
        }
    }
    // Comprueba si un elemento existe en la lista
    isExist(data) {
        if( this.head === null){
            return false;
        }
        else {
            let pointer = this.head;
            while (pointer !== null) {
                if (pointer.data === data) {
                    return true;
                }
                pointer = pointer.next;
            }
            return false;
        }
    }
    // Obtiene el dato de un elemento en una posición específica
    getDataByPosition(position){
        if( this.head === null){
            return null;
        }
        else{
            let pointer = this.head;
            let counter = 0;
            while ( counter < position && pointer.next !== null){
                pointer = pointer.next;
                counter++;
            }
            if (counter !== position){
                return null;
            }
            else{
                return pointer.data;
            }
        }
    }
    // Obtiene la posición de un elemento por su valor
    getPositionByData(data) {
        if (this.head === null) {
            return null;
        } else {
            let pointer = this.head;
            let counter = 0;
            while (pointer !== null) {
                if (pointer.data === data) {
                    return counter;
                }
                pointer = pointer.next;
                counter++;
            }
            return -1;
        }
    }
}

// Ejemplo de uso de la lista
const personas = new List();
personas.insert("Paco");
personas.insert(2);
personas.insert("AAA");
personas.insert(true);
personas.insert("Hola mundo");
personas.insert("a");
personas.insert(234.88);
personas.insertToEnd("END");
personas.insertToStart("START");
personas.insertByPosition(2, "POSITION");
personas.removeFirstPosition();
personas.removeLastPosition();
personas.removeByPosition(4);
personas.removeByData("Hola mundo");
const nodoEncontrado = personas.find("hola");

if (nodoEncontrado !== null) {
    console.log("Nodo encontrado: " + nodoEncontrado.data);
} else {
    console.log("El valor no se encuentra en la lista.");
}

const nodoFindByposition = personas.findByPosition(0);
if (nodoFindByposition !== null) {
    console.log("Nodo encontrado: " + nodoFindByposition.data);
} else {
    console.log("El valor no se encuentra en la lista.");
}

if (personas.isExist("AA"))
    console.log("sTrue");
else{
    console.log("False");
}

console.log(personas.getDataByPosition(3));
console.log(personas.getPositionByData("a"));

console.log("La lista mide: " + personas.getSize());
console.log("Los valores de la lista son: ->" + personas);
