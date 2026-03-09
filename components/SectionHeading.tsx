type Props = {
  kicker: string;
  title: string;
  text?: string;
};

export function SectionHeading({ kicker, title, text }: Props) {
  return (
    <div className="max-w-2xl">
      <div className="section-kicker">{kicker}</div>
      <h2 className="section-title mb-4">{title}</h2>
      {text ? <p className="text-soft text-lg leading-8">{text}</p> : null}
    </div>
  );
}
