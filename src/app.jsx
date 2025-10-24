// src/App.jsx
import { Canvas } from '@react-three/fiber'
// ¡ASEGÚRATE DE IMPORTAR ENVIRONMENT!
import { OrbitControls, Center, Environment } from '@react-three/drei'
import { Model } from './model.jsx'
import { Suspense } from 'react'

export default function App() {
  return (
    <Canvas style={{ height: '100vh', width: '100vw' }} camera={{ position: [0, 1, 5] }}>
      <Suspense fallback={null}>
        
        <axesHelper args={[5]} />
        <gridHelper />
        
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 5]} intensity={2} />

        {/* ¡AÑADE EL ENTORNO! */}
        <Environment preset="sunset" />

        <Center>
          {/* Este modelo ahora usa su material original */}
          <Model /> 
        </Center>
        
        <OrbitControls />

      </Suspense>
    </Canvas>
  )
}