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

//for balanced tree
const testTree = new BST();

[8, 4, 12, 2, 6, 10, 14].forEach(value => {
    testTree.insert(value);
});

console.log(testTree.inorder());
console.log(testTree.preorder());
console.log(testTree.postorder());