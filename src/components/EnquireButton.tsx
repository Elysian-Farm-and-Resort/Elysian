import { whatsappUrl } from "@/data/elysian.data";

type Props = {
  offering: string;
  className?: string;
};

export function EnquireButton({ offering, className = "" }: Props) {
  const message = `Hello, I am interested in ${offering} at Elysian Farms & Resort. Please provide more information.`;

  return (
    <a
      className={`elysian-enquire ${className}`}
      href={whatsappUrl(message)}
      target="_blank"
      rel="noreferrer"
    >
      Enquire Now <span aria-hidden="true">→</span>
    </a>
  );
}
