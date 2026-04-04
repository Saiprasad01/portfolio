export function SkeletonBlock({ width = '100%', height = 20, style = {} }: {
  width?: string | number;
  height?: string | number;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="skeleton"
      style={{ width, height, ...style }}
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="card" style={{ padding: 28 }}>
      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <SkeletonBlock width={48} height={48} style={{ borderRadius: 12, flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <SkeletonBlock height={12} style={{ marginBottom: 8, borderRadius: 4 }} />
          <SkeletonBlock width="60%" height={12} style={{ borderRadius: 4 }} />
        </div>
      </div>
      <SkeletonBlock height={12} style={{ marginBottom: 8, borderRadius: 4 }} />
      <SkeletonBlock height={12} style={{ marginBottom: 8, borderRadius: 4 }} />
      <SkeletonBlock width="75%" height={12} style={{ marginBottom: 16, borderRadius: 4 }} />
      <div style={{ display: 'flex', gap: 8 }}>
        {[80, 60, 70].map((w, i) => (
          <SkeletonBlock key={i} width={w} height={22} style={{ borderRadius: 50 }} />
        ))}
      </div>
    </div>
  );
}
