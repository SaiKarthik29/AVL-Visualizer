import { useState, useRef } from "react"
import Controls from "./components/Controls"
import TreeCanvas from "./components/TreeCanvas"
import HistoryPanel from "./components/HistoryPanel"
import { AVLTree } from "./logic/avlTree"

function App() {

  const treeRef = useRef(new AVLTree())

  const [root, setRoot] = useState(null)
  const [steps, setSteps] = useState([])

  const [rotationNode, setRotationNode] = useState(null)
  const [rotationNodes, setRotationNodes] = useState([])

  const [searchNode, setSearchNode] = useState(null)
  const [searchMessage, setSearchMessage] = useState("")

  const [rotationLabel, setRotationLabel] = useState("")
  const [rotationArrow, setRotationArrow] = useState("")

  const [insertingValue, setInsertingValue] = useState(null)
  const [insertionPath, setInsertionPath] = useState([])

  const insertValue = (val) => {

    const tree = treeRef.current

    tree.steps = []
    tree.path = []

    const newRoot = tree.insert(root, val)
    const path = [...tree.path]

    setInsertingValue(val)
    setInsertionPath(path)

    const stepDelay = 800

    setTimeout(() => {

      const beforeRotationTree = JSON.parse(JSON.stringify(root))

      setRoot(beforeRotationTree)
      setSteps([...tree.steps])

      setInsertingValue(null)
      setInsertionPath([])

      const rotationStep = tree.steps.find(s => s.type === "rotation")

      if (rotationStep) {

        setRotationNodes([rotationStep.node])
        setRotationNode(rotationStep.node)

        if (rotationStep.message.includes("LL")) {
          setRotationLabel("LL Rotation")
          setRotationArrow("↻")
        }
        else if (rotationStep.message.includes("RR")) {
          setRotationLabel("RR Rotation")
          setRotationArrow("↺")
        }
        else if (rotationStep.message.includes("LR")) {
          setRotationLabel("LR Rotation")
          setRotationArrow("↻↺")
        }
        else if (rotationStep.message.includes("RL")) {
          setRotationLabel("RL Rotation")
          setRotationArrow("↺↻")
        }

        setTimeout(() => {
          setRoot(JSON.parse(JSON.stringify(newRoot)))
        }, 700)

        setTimeout(() => {
          setRotationNode(null)
          setRotationNodes([])
          setRotationLabel("")
          setRotationArrow("")
        }, 2000)

      } else {

        setRoot(JSON.parse(JSON.stringify(newRoot)))

      }

    }, stepDelay * (path.length + 1))
  }

  const deleteValue = (val) => {

    const tree = treeRef.current
    tree.steps = []

    const newRoot = tree.delete(root, val)

    setRoot(JSON.parse(JSON.stringify(newRoot)))
    setSteps([...tree.steps])
  }

  const searchValue = (val) => {

    let current = root
    const path = []

    while (current) {

      path.push(current.value)

      if (val === current.value)
        break

      if (val < current.value)
        current = current.left
      else
        current = current.right
    }

    // animate traversal
    path.forEach((nodeValue, index) => {

      setTimeout(() => {
        setSearchNode(nodeValue)
      }, index * 700)

    })

    setTimeout(() => {

      if (!current) {
        setSearchMessage(`❌ Value ${val} not found in the tree`)
      }
      else {
        setSearchMessage(`✅ Value ${val} found in the tree`)
      }

      setSearchNode(null)

      setTimeout(() => {
        setSearchMessage("")
      }, 2000)

    }, path.length * 700)

  }

  const clearTree = () => {

    setRoot(null)
    setSteps([])
    setRotationNode(null)
    setRotationNodes([])
    setSearchNode(null)
    setSearchMessage("")

  }

  return (

    <div className="relative min-h-screen bg-gradient-to-r from-indigo-500 to-purple-600">

      <h1 className="text-center text-white text-4xl font-bold pt-6">
        AVL Tree Visualizer
      </h1>

      {/* Legend */}
      <div className="absolute right-6 top-20 bg-black/50 backdrop-blur-lg text-white px-5 py-4 rounded-xl shadow-xl text-sm border border-white/20">

        <div className="font-bold mb-2 text-center">Node Color Guide</div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-white border"></div>
          <span>Normal Node</span>
        </div>

        <div className="flex items-center gap-2 mt-1">
          <div className="w-4 h-4 rounded-full bg-blue-500 border"></div>
          <span>Search Node</span>
        </div>

        <div className="flex items-center gap-2 mt-1">
          <div className="w-4 h-4 rounded-full bg-red-500 border"></div>
          <span>Rotation Node</span>
        </div>

        <div className="flex items-center gap-2 mt-1">
          <div className="w-4 h-4 rounded-full bg-yellow-400 border"></div>
          <span>Insert Node</span>
        </div>

      </div>

      <Controls
        onInsert={insertValue}
        onDelete={deleteValue}
        onSearch={searchValue}
        onClear={clearTree}
      />

      {/* Search result message */}
      {searchMessage && (
  <div
    className={`text-center mt-4 text-lg font-bold ${
      searchMessage.includes("not found")
        ? "text-red-400"
        : "text-green-400"
    }`}
  >
    {searchMessage}
  </div>
)}

      {rotationLabel && (
        <div className="text-center mt-4">

          <div className="text-yellow-300 text-xl font-bold animate-pulse">
            {rotationLabel}
          </div>

          <div className="text-4xl text-white mt-1">
            {rotationArrow}
          </div>

        </div>
      )}

      <TreeCanvas
        root={root}
        rotationNode={rotationNode}
        rotationNodes={rotationNodes}
        searchNode={searchNode}
        insertingValue={insertingValue}
        insertionPath={insertionPath}
      />

      <HistoryPanel steps={steps} />

    </div>
  )
}

export default App