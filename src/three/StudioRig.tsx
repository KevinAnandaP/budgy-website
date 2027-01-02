import { Environment, Lightformer } from '@react-three/drei';

interface StudioRigProps {
  accentColor?: string;
}

/**
 * Self-contained procedural studio lighting & reflection rig.
 * Uses Lightformers inside Environment so zero external HDR network files are needed.
 */
export function StudioRig({ accentColor = '#2457db' }: StudioRigProps) {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#ffffff" />
      <directionalLight position={[-5, -2, 3]} intensity={1.1} color={accentColor} />
      <pointLight position={[0, 3, 4]} intensity={1.4} color="#dbeafe" />
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#ffffff"
          position={[0, 5, 4]}
          scale={[10, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#93c5fd"
          position={[-5, 2, 2]}
          scale={[5, 5, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          color={accentColor}
          position={[5, -1, 3]}
          scale={[6, 6, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#ffffff"
          position={[0, -5, 2]}
          scale={[8, 3, 1]}
          target={[0, 0, 0]}
        />
      </Environment>
    </>
  );
}
