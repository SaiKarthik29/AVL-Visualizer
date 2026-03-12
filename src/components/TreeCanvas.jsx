import { motion } from "framer-motion"

export default function TreeCanvas({
  root,
  rotationNode,
  rotationNodes,
  searchNode,
  insertingValue,
  insertionPath
}) {

  const nodes = []
  const edges = []

  const levelGap = 100
  const nodeGap = 60

  function getWidth(node) {
    if (!node) return 0
    return Math.max(1, getWidth(node.left) + getWidth(node.right))
  }

  function layout(node, depth, xStart, xEnd, parent = null) {
    if (!node) return

    const x = (xStart + xEnd) / 2
    const y = depth * levelGap + 80

    const balance =
      (node.left ? node.left.height : 0) -
      (node.right ? node.right.height : 0)

    nodes.push({
      value: node.value,
      height: node.height,
      balance,
      x,
      y
    })

    if (parent) {
      edges.push({
        x1: parent.x,
        y1: parent.y,
        x2: x,
        y2: y
      })
    }

    const mid = x

    if (node.left) {
      layout(node.left, depth + 1, xStart, mid - nodeGap, { x, y })
    }

    if (node.right) {
      layout(node.right, depth + 1, mid + nodeGap, xEnd, { x, y })
    }
  }

  if (root) layout(root, 0, 100, 900)

  const pathCoords = insertionPath
    ?.map(v => nodes.find(n => n.value === v))
    .filter(Boolean)

  const keyframeX = pathCoords?.map(p => p.x) || []
  const keyframeY = pathCoords?.map(p => p.y) || []

  return (
    <div className="flex justify-center mt-10">

      <svg width="1000" height="600">

        {/* Edges */}
        {edges.map((e, i) => (
          <motion.line
            key={i}
            x1={e.x1}
            y1={e.y1}
            x2={e.x2}
            y2={e.y2}
            stroke="white"
            strokeWidth="2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          />
        ))}

        {/* Nodes */}
        {nodes.map((n) => {

          const isRotationNode = rotationNodes?.includes(n.value)
          const isSearchNode = n.value === searchNode

          return (
            <g key={`${n.value}-${n.x}-${n.y}`}>

              <motion.circle
                cx={n.x}
                cy={n.y}
                r="25"

                fill={
                  isRotationNode
                    ? "#ef4444"
                    : isSearchNode
                    ? "#3b82f6"
                    : "white"
                }

                stroke="black"
                strokeWidth="2"

                animate={{
                  scale: isRotationNode || isSearchNode ? 1.3 : 1
                }}

                transition={{
                  duration: 0.35
                }}
              />

              <text
                x={n.x}
                y={n.y - 5}
                textAnchor="middle"
                fontSize="14"
                fill="black"
                fontWeight="bold"
              >
                {n.value}
              </text>

              <text
                x={n.x}
                y={n.y + 12}
                textAnchor="middle"
                fontSize="10"
                fill="black"
              >
                H:{n.height} BF:{n.balance}
              </text>

            </g>
          )
        })}

        {/* Insert animation node */}
        {insertingValue && pathCoords.length > 0 && (

          <motion.g>

            <motion.circle
              r="25"
              fill="#facc15"
              stroke="#f59e0b"
              strokeWidth="2"

              initial={{
                cx: pathCoords[0].x,
                cy: pathCoords[0].y
              }}

              animate={{
                cx: keyframeX,
                cy: keyframeY
              }}

              transition={{
                duration: keyframeX.length * 1.2,
                times: keyframeX.map((_, i) => i / (keyframeX.length - 1)),
                ease: "linear"
              }}
            />

            <motion.text
              initial={{
                x: pathCoords[0].x,
                y: pathCoords[0].y - 5
              }}

              animate={{
                x: keyframeX,
                y: keyframeY.map(y => y - 5)
              }}

              transition={{
                duration: keyframeX.length * 1.2,
                times: keyframeX.map((_, i) => i / (keyframeX.length - 1)),
                ease: "linear"
              }}

              textAnchor="middle"
              fontSize="14"
              fill="black"
              fontWeight="bold"
            >
              {insertingValue}
            </motion.text>

          </motion.g>

        )}

      </svg>

    </div>
  )
}