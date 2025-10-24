// src/Model.jsx
import React from 'react'
import { useGLTF } from '@react-three/drei'

export function Model(props) {
  const { nodes, materials } = useGLTF('/human+figurine+3d+model.glb')
  return (
    <group {...props} dispose={null}>
      {/* ¡AQUÍ ESTÁ EL CAMBIO!
        Quitamos el 'material={...}' original
        y lo reemplazamos por un material rojo simple.
      */}
     <mesh 
  geometry={nodes['tripo_node_a7755b14-455e-460a-843c-ad90656bc6c5'].geometry} 
  material={materials['tripo_mat_a7755b14-455e-460a-843c-ad90656bc6c5']} 
/>
    </group>
  )
}

useGLTF.preload('/human+figurine+3d+model.glb')