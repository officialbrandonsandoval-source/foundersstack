type Props = {
  href: string;
  label: string;
  subtext?: string;
};

export default function AffiliateCTA({ href, label, subtext }: Props) {
  return (
    <div className="my-8 p-6 bg-blue-50 border border-blue-100 rounded-xl text-center">
      <a href={href} target="_blank" rel="noopener noreferrer" className="cta-button no-underline">
        {label}
      </a>
      {subtext && (
        <p className="text-xs text-gray-500 mt-3 mb-0">{subtext}</p>
      )}
    </div>
  );
}
