import React, { useCallback, useState } from "react";
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MiniMap,
  useEdgesState,
  useNodesState,
  Handle,
  Position,
} from "reactflow";
import "reactflow/dist/style.css";

const CustomNode = ({ id, data }) => {
  const handleNameChange = (e) => {
    const newName = e.target.value;
    if (!data.setNodes) return; // safety check
    data.setNodes((nds) =>
      nds.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, label: newName } } : node
      )
    );
  };

  return (
    <div
      style={{
        padding: 10,
        borderRadius: 8,
        background: "#2563eb",
        color: "white",
        textAlign: "center",
        width: 160,
      }}
    >
      <input
        type="text"
        value={data.label}
        onChange={handleNameChange}
        placeholder="Enter name"
        style={{
          width: "100%",
          padding: "4px",
          borderRadius: 4,
          border: "none",
          marginBottom: 5,
          fontSize: 12,
          textAlign: "center",
        }}
      />
      <button
        style={{
          marginTop: 5,
          background: "#10b981",
          border: "none",
          padding: "4px 8px",
          color: "white",
          borderRadius: 4,
          cursor: "pointer",
          fontSize: 12,
        }}
        onClick={() => data.onAddChild(id)}
      >
        + Add Child
      </button>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

const nodeTypes = { custom: CustomNode };

const initialNodes = [
  {
    id: "1",
    type: "custom",
    position: { x: 500, y: 100 },
    data: { label: "Root", id: "1" },
  },
];

const initialEdges = [];

const TreeFlow = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [count, setCount] = useState(2);

  const addChildNode = useCallback(
    (parentId) => {
      setNodes((nds) => {
        const parentNode = nds.find((n) => n.id === parentId);
        const childrenCount = nds.filter(
          (n) => n.data?.parentId === parentId
        ).length;

        if (childrenCount >= 3) {
          alert("Maximum 3 children allowed per node!");
          return nds;
        }

        const newId = String(count);

        const newNode = {
          id: newId,
          type: "custom",
          position: {
            x: parentNode.position.x + (childrenCount - 1) * 150,
            y: parentNode.position.y + 150,
          },
          data: {
            label: `Node ${newId}`,
            id: newId,
            parentId,
          },
        };

        setEdges((eds) => [
          ...eds,
          {
            id: `e${parentId}-${newId}`,
            source: parentId,
            target: newId,
            animated: true,
          },
        ]);

        setCount((c) => c + 1);

        return [...nds, newNode];
      });
    },
    [count, setNodes, setEdges]
  );

  
  const nodesWithHandlers = nodes.map((n) => ({
    ...n,
    data: {
      ...n.data,
      onAddChild: addChildNode,
      setNodes, 
    },
  }));

  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <ReactFlow
        nodes={nodesWithHandlers}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
      >
        <MiniMap />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
};

export default TreeFlow;
