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
    this.path = []   // track insertion path
  }

  height(node) {
    return node ? node.height : 0
  }

  balance(node) {
    return node ? this.height(node.left) - this.height(node.right) : 0
  }

  // RIGHT ROTATION
  rightRotate(y) {

    const x = y.left
    const t2 = x.right

    x.right = y
    y.left = t2

    y.height = Math.max(this.height(y.left), this.height(y.right)) + 1
    x.height = Math.max(this.height(x.left), this.height(x.right)) + 1

    return x
  }

  // LEFT ROTATION
  leftRotate(x) {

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

    // track path for animation
    this.path.push(node.value)

    if (value < node.value) {
      node.left = this.insert(node.left, value)
    } else {
      node.right = this.insert(node.right, value)
    }

    node.height =
      1 + Math.max(this.height(node.left), this.height(node.right))

    const balance = this.balance(node)

    // LL ROTATION
    if (balance > 1 && value < node.left.value) {

      this.steps.push({
        type: "rotation",
        message: "LL Rotation",
        node: node.value
      })

      return this.rightRotate(node)
    }

    // RR ROTATION
    if (balance < -1 && value >= node.right.value) {

      this.steps.push({
        type: "rotation",
        message: "RR Rotation",
        node: node.value
      })

      return this.leftRotate(node)
    }

    // LR ROTATION
    if (balance > 1 && value >= node.left.value) {

      this.steps.push({
        type: "rotation",
        message: "LR Rotation",
        node: node.value
      })

      node.left = this.leftRotate(node.left)
      return this.rightRotate(node)
    }

    // RL ROTATION
    if (balance < -1 && value < node.right.value) {

      this.steps.push({
        type: "rotation",
        message: "RL Rotation",
        node: node.value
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

    // LL
    if (balance > 1 && this.balance(node.left) >= 0)
      return this.rightRotate(node)

    // LR
    if (balance > 1 && this.balance(node.left) < 0) {
      node.left = this.leftRotate(node.left)
      return this.rightRotate(node)
    }

    // RR
    if (balance < -1 && this.balance(node.right) <= 0)
      return this.leftRotate(node)

    // RL
    if (balance < -1 && this.balance(node.right) > 0) {
      node.right = this.rightRotate(node.right)
      return this.leftRotate(node)
    }

    return node
  }

}