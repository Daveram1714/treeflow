import React from 'react'
import TreeFlow from './Tree'
import { ReactFlowProvider } from 'reactflow'

const App = () => {
  return (
    <div>
      <ReactFlowProvider>

      <TreeFlow />
      </ReactFlowProvider>
    </div>
  )
}

export default App
