// لاستبدال صورة: ضع ملفك في public/images وعدّل المسار هنا
export default function SceneIllustration({ epNum, title }) {
  return (
    <img
      src={`./images/episode-${epNum}.svg`}
      alt={`رسم توضيحي للحلقة: ${title}`}
      width="600"
      height="340"
      className="scene-image"
    />
  );
}
