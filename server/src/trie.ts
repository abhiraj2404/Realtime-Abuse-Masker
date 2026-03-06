export class TrieNode{
    children: { [key: string] : TrieNode};
    endOfWord: boolean;

    constructor() {
        this.children = {};
        this.endOfWord = false;
    }
}

export class Trie{
    root: TrieNode;
    constructor(){
        this.root = new TrieNode();
    }

    insertWord(word: string) {
        let node = this.root;
        for( let char of word.toLowerCase()){
            if(!node.children[char]){
                node.children[char] = new TrieNode();
            } 
            node = node.children[char];
        }
        node.endOfWord = true;
    }

    search(word: string) {
        let node = this.root;
        for(let char of word.toLowerCase()){
            if(!node.children[char]) return false;
            node = node.children[char];
        }
        return node.endOfWord;
    }
}