class AVLNode {
  constructor(value) {
    this.value = value
    this.left = null
    this.right = null
    this.height = 1
  }
}

export class AVLTree {

  constructor() {
    this.steps = []
    this.path = []   // NEW: track insertion path
  }

  height(node) {
    return node ? node.height : 0
  }

  balance(node) {
    return node ? this.height(node.left) - this.height(node.right) : 0
  }

  rightRotate(y) {

    this.steps.push({
      type: "rotation",
      message: "Right Rotation (LL case)",
      node: y.value
    })

    const x = y.left
    const t2 = x.right

    x.right = y
    y.left = t2

    y.height = Math.max(this.height(y.left), this.height(y.right)) + 1
    x.height = Math.max(this.height(x.left), this.height(x.right)) + 1

    return x
  }

  leftRotate(x) {

    this.steps.push({
      type: "rotation",
      message: "Left Rotation (RR case)",
      node: x.value
    })

    const y = x.right
    const t2 = y.left

    y.left = x
    x.right = t2

    x.height = Math.max(this.height(x.left), this.height(x.right)) + 1
    y.height = Math.max(this.height(y.left), this.height(y.right)) + 1

    return y
  }

  insert(node, value) {

    this.steps.push({
      type: "insert",
      message: `Insert ${value}`
    })

    if (!node) return new AVLNode(value)

    // Track path for animation
    this.path.push(node.value)

    if (value < node.value) {
      node.left = this.insert(node.left, value)
    } else {
      node.right = this.insert(node.right, value)
    }

    node.height =
      1 + Math.max(this.height(node.left), this.height(node.right))

    const balance = this.balance(node)

    // LL
    if (balance > 1 && value < node.left.value) {
      this.steps.push({
        type: "imbalance",
        message: "LL imbalance detected"
      })
      return this.rightRotate(node)
    }

    // RR
    if (balance < -1 && value >= node.right.value) {
      this.steps.push({
        type: "imbalance",
        message: "RR imbalance detected"
      })
      return this.leftRotate(node)
    }

    // LR
    if (balance > 1 && value >= node.left.value) {

      this.steps.push({
        type: "imbalance",
        message: "LR imbalance detected"
      })

      node.left = this.leftRotate(node.left)
      return this.rightRotate(node)
    }

    // RL
    if (balance < -1 && value < node.right.value) {

      this.steps.push({
        type: "imbalance",
        message: "RL imbalance detected"
      })

      node.right = this.rightRotate(node.right)
      return this.leftRotate(node)
    }

    return node
  }

  minValueNode(node) {
    let current = node

    while (current.left !== null) {
      current = current.left
    }

    return current
  }

  delete(node, value) {

    if (!node) return node

    if (value < node.value) {
      node.left = this.delete(node.left, value)
    }
    else if (value > node.value) {
      node.right = this.delete(node.right, value)
    }
    else {

      this.steps.push({
        type: "delete",
        message: `Delete ${value}`
      })

      if (!node.left || !node.right) {

        let temp = node.left ? node.left : node.right

        if (!temp) {
          node = null
        }
        else {
          node = temp
        }

      }
      else {

        const temp = this.minValueNode(node.right)

        node.value = temp.value

        node.right = this.delete(node.right, temp.value)
      }
    }

    if (!node) return node

    node.height =
      1 + Math.max(this.height(node.left), this.height(node.right))

    const balance = this.balance(node)

    if (balance > 1 && this.balance(node.left) >= 0)
      return this.rightRotate(node)

    if (balance > 1 && this.balance(node.left) < 0) {
      node.left = this.leftRotate(node.left)
      return this.rightRotate(node)
    }

    if (balance < -1 && this.balance(node.right) <= 0)
      return this.leftRotate(node)

    if (balance < -1 && this.balance(node.right) > 0) {
      node.right = this.rightRotate(node.right)
      return this.leftRotate(node)
    }

    return node
  }

}