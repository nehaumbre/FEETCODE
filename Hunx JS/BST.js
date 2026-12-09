//BST-Binary Search TRee
// A BST is a tree data structure where:
// - Values smaller than a node go to its left.
// - Values greater than a node go to its right.
// - Each node can have at most two children.


//How to represent Node in js

class Node {
    constructor(value){
        this.value = value
        this.left  = null
        this.right = null
    }
}

class BST {
    constructor(){
        // Why root = null?

        // Because when we create a new BST, it has no nodes yet.
        this.root = null
    }

    insert(value){
        if(!this.root) {
            this.root = new Node(value)
            return;
        }
        let current = this.root;

        while(true){
        if(value > current.value){
             if(current.right){
                current = current.right
             }else{
               current.right = new Node(value)
                 return;
             }
         }else if(value < current.value){
            if(current.left){
                current = current.left
            }else {
                current.left = new Node(value)
                return;
            }

        } else {
            return;
        }
    }}

    search(value){
        let current = this.root
        // Keep searching while current exists; null means not found.
        while(current){
            if(current.value === value){
                return current
            }
            if(value < current.value){
                current = current.left
            }
            else if(value > current.value){
                current = current.right
            }
        }
        return null
    }


    /*
   BST TIME COMPLEXITY

   Method       Average Case       Worst Case
   --------------------------------------------
   insert()       O(log n)            O(n)
   search()       O(log n)            O(n)
   includes()     O(log n)            O(n)

   BST SPACE COMPLEXITY

   insert()       O(1)
   search()       O(1)
   includes()     O(1)

   Note:
   - Average case assumes the tree is reasonably balanced.
   - Worst case occurs when the tree becomes skewed.
   - Space complexity above is auxiliary space.
*/


    includes(value){
        return this.search(value) !== null
    }

    inorder(){
        const result = []

        //helper function to traverse left child
        function traverse(node){
            if (node === null) return;

            traverse(node.left);
            result.push(node.value);
            traverse(node.right);
        }
        traverse(this.root)
        return result;
    }


    preorder(){
        const result = []

        //helper function to traverse left child
        function traverse(node){
            if (node === null) return;

            result.push(node.value);
            traverse(node.left);
            traverse(node.right);
        }
        traverse(this.root)
        return result;
    }

    postorder(){
        const result = []

        //helper function to traverse left child
        function traverse(node){
            if (node === null) return;


            traverse(node.left);
            traverse(node.right);
            result.push(node.value);
        }
        traverse(this.root)
        return result;
    }

    bfs() {
        const queue = [this.root] //stores need to visit values. BFS always starts with root node
        const result = [] //stores already visited values
        // we should handle an empty tree.
        // Otherwise, [this.root] would contain null,
        // and accessing current.value would cause an error.
        if (!this.root) return result;
        //Every time we process a node, we remove it from the queue and add its children.
        // Once the queue is empty, we've visited every node.
        // push()	Adds an item to the end of an array
        // shift()	Removes and returns the first item
        while(queue.length > 0) {
            const current = queue.shift()  //we removed first item and made it current
            result.push(current.value) //push currents value in result:node
            //only add children if they exist.
            if(current.left){queue.push(current.left);}
            if(current.right){queue.push(current.right);}
        }
        return result;
    }

    //to find the minimum value, we keep moving left until there is no left child
    min(){
        let current = this.root

        if(!this.root) return null;
        while(current.left){
            current = current.left
        }
        return current.value
    }
    //same for max but do right child
    max(){
        let current = this.root

        if(!this.root) return null;
        while(current.right){
            current = current.right
        }
        return current.value
    }
    //counting nodes
    count(){

        function countingFn(node){
            if (node === null) return 0;

            return 1+countingFn(node.left) + countingFn(node.right);
        }
        return countingFn(this.root)
    }

    //Height of a BST
    height(){
        function level(node){
            if (node === null) return -1;

            return 1+ Math.max(level(node.left), level(node.right));
        }
        return level(this.root);
    }
}

const tree = new BST();

tree.insert(10);
tree.insert(5);
tree.insert(15);
tree.insert(20);
tree.insert(3);

console.log(tree)

console.log(tree.root.left.left.value);   // 3
console.log(tree.root.right.right.value); // 20


console.log(tree.search(20)); // Node containing 20
console.log(tree.search(99)); // null

console.log(tree.includes(20));
console.log(tree.includes(1));
console.log(tree.includes(99));


console.log(tree.inorder());


const tree2 = new BST();

tree2.insert(8);
tree2.insert(4);
tree2.insert(12);
tree2.insert(2);
tree2.insert(6);

console.log(tree2.inorder());
console.log(tree.preorder());
console.log(tree.postorder());

// for balanced tree
const testTree = new BST();

[8, 4, 12, 2, 6, 10, 14].forEach(value => {
    testTree.insert(value);
});

console.log(testTree.inorder());
console.log(testTree.preorder());
console.log(testTree.postorder());



//BFS uses a Queue.
//
// A queue follows FIFO:
//
// First In, First Out.


// We put the root node into the queue first because BFS starts at the top of the tree.


console.log("Executing BFS")
const testBFSTree = new BST();

[8, 4, 12, 2, 6, 10, 14].forEach(value => {
    testBFSTree.insert(value);
});

console.log(testBFSTree.bfs());

// - DFS uses recursion to explore branches.
// - BFS uses a queue to visit nodes level by level.


const secondTree = new BST();

[15, 10, 20, 8, 12, 17, 25, 6].forEach(value => {
    secondTree.insert(value);
});

console.log("Tests-------------------------------");
console.log("Minimum:", secondTree.min());
console.log("Maximum:", secondTree.max());
console.log("Count:", secondTree.count());
console.log("Height:", secondTree.height());

console.log("Inorder:", secondTree.inorder());
console.log("Preorder:", secondTree.preorder());
console.log("Postorder:", secondTree.postorder());
console.log("BFS:", secondTree.bfs());