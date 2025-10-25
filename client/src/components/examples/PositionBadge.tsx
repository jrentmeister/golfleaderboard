import PositionBadge from '../PositionBadge';

export default function PositionBadgeExample() {
  return (
    <div className="flex gap-4">
      <PositionBadge position={1} />
      <PositionBadge position={2} />
      <PositionBadge position={3} />
      <PositionBadge position={10} />
    </div>
  );
}
