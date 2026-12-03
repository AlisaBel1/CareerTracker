import { ShaderGradient, ShaderGradientCanvas } from "@shadergradient/react";

// Settings taken from the "Mint" preset on shadergradient.co, slowed down a bit
// so it doesn't fight with the text on top of it.
export default function HeroGradient({ still = false }: { still?: boolean }) {
  return (
    <ShaderGradientCanvas
      className="!absolute inset-0 animate-in fade-in-0 duration-1000"
      pointerEvents="none"
      pixelDensity={1}
      fov={45}
      powerPreference="low-power"
    >
      <ShaderGradient
        control="props"
        type="waterPlane"
        animate={still ? "off" : "on"}
        uTime={0}
        uSpeed={0.15}
        uStrength={3.4}
        uDensity={1.2}
        uFrequency={0}
        uAmplitude={0}
        positionX={0}
        positionY={0.9}
        positionZ={-0.3}
        rotationX={45}
        rotationY={0}
        rotationZ={0}
        color1="#94ffd1"
        color2="#6bf5ff"
        color3="#ffffff"
        reflection={0.1}
        cAzimuthAngle={170}
        cPolarAngle={70}
        cDistance={4.4}
        cameraZoom={1}
        lightType="3d"
        brightness={1.2}
        envPreset="city"
        grain="off"
      />
    </ShaderGradientCanvas>
  );
}
